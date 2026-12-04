#!/usr/bin/env python3
"""Validate the native Codex catalog and catch common catalog drift."""
import copy
import json
from pathlib import Path
import unittest


ROOT = Path(__file__).resolve().parents[2]


def load(path):
    return json.loads((ROOT / path).read_text(encoding="utf-8"))


class CodexMarketplace(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.codex = load(".agents/plugins/marketplace.json")
        cls.claude = load(".claude-plugin/marketplace.json")
        cls.patternfly = load("plugins/patternfly/.codex-plugin/plugin.json")
        cls.patternfly_meta = load("plugins/patternfly/.claude-plugin/plugin.json")

    def entries(self, catalog):
        plugins = catalog["plugins"]
        self.assertIsInstance(plugins, list)
        result = {}
        for plugin in plugins:
            name = plugin["name"]
            self.assertIsInstance(name, str)
            self.assertTrue(name)
            self.assertNotIn(name, result, f"duplicate plugin: {name}")
            result[name] = plugin
        return result

    def check_catalog(self, codex, claude):
        # Keep plugin@marketplace IDs stable for existing Claude-compatible installs.
        self.assertEqual(codex["name"], claude["name"])
        native = self.entries(codex)
        legacy = self.entries(claude)

        # Codex groups PatternFly skills and retains the separate routing agent.
        self.assertIn("patternfly", legacy)
        self.assertIn("pf-assist", legacy)
        self.assertEqual(
            set(native),
            {name for name in legacy if not name.startswith("pf-")} | {"pf-assist"},
        )

        for name, plugin in native.items():
            source = plugin["source"]
            self.assertEqual(source["source"], "local")
            path = source["path"]
            self.assertIsInstance(path, str)
            self.assertTrue(path.startswith("./"), path)
            self.assertNotIn("..", Path(path).parts, path)
            directory = (ROOT / path).resolve()
            self.assertTrue(directory.is_relative_to(ROOT), path)
            self.assertTrue(directory.is_dir(), path)
            manifest = directory / ".claude-plugin" / "plugin.json"
            self.assertTrue(manifest.is_file(), str(manifest))
            self.assertEqual(json.loads(manifest.read_text(encoding="utf-8"))["name"], name)
            self.assertEqual(path, legacy[name]["source"])
            self.assertEqual(plugin["policy"]["installation"], "AVAILABLE")
            self.assertEqual(plugin["policy"]["authentication"], "ON_INSTALL")
            self.assertEqual(plugin["category"], "Productivity")

    def check_patternfly_manifest(self, manifest, meta):
        self.assertEqual(manifest["name"], "patternfly")
        self.assertTrue(manifest["description"])
        self.assertNotIn("mcpServers", manifest)
        self.assertEqual(meta["name"], "patternfly")
        dependencies = meta["dependencies"]
        self.assertIsInstance(dependencies, list)
        self.assertEqual(len(dependencies), len(set(dependencies)))

        base = ROOT / "plugins/patternfly"
        expected = set()
        for dependency in dependencies:
            self.assertIsInstance(dependency, str)
            self.assertTrue(dependency.startswith("pf-"), dependency)
            self.assertEqual(Path(dependency).name, dependency)
            directory = base / dependency
            self.assertTrue(directory.is_dir(), str(directory))
            if (directory / "skills").is_dir():
                expected.add(f"./{dependency}/skills")

        skills = manifest["skills"]
        self.assertIsInstance(skills, list)
        self.assertTrue(skills)
        self.assertTrue(all(isinstance(path, str) for path in skills))
        self.assertEqual(len(skills), len(set(skills)), "duplicate skill root")
        self.assertEqual(set(skills), expected)
        skill_names = set()
        for path in skills:
            self.assertTrue(path.startswith("./"), path)
            self.assertNotIn("..", Path(path).parts, path)
            directory = (base / path).resolve()
            self.assertTrue(directory.is_relative_to(base.resolve()), path)
            self.assertTrue(directory.is_dir(), path)
            skill_files = list(directory.glob("*/SKILL.md"))
            self.assertTrue(skill_files, f"no skills in {path}")
            for skill_file in skill_files:
                name = skill_file.parent.name
                self.assertNotIn(name, skill_names, f"duplicate skill: {name}")
                skill_names.add(name)

    def test_repository_catalog(self):
        self.check_catalog(self.codex, self.claude)

    def test_patternfly_manifest(self):
        self.check_patternfly_manifest(self.patternfly, self.patternfly_meta)

    def test_rejects_catalog_drift(self):
        def missing(catalog):
            catalog["plugins"].pop()

        def duplicate(catalog):
            catalog["plugins"].append(copy.deepcopy(catalog["plugins"][0]))

        def bad_id(catalog):
            catalog["name"] = "different-marketplace"

        def bad_path(catalog):
            catalog["plugins"][0]["source"]["path"] = "./plugins/not-a-plugin"

        def escaping_path(catalog):
            catalog["plugins"][0]["source"]["path"] = "./plugins/../plugins/patternfly/pf-assist"

        def bad_policy(catalog):
            catalog["plugins"][0]["policy"]["installation"] = "NOT_AVAILABLE"

        def separated_workshop(catalog):
            catalog["plugins"].append({
                "name": "pf-workshop",
                "source": {"source": "local", "path": "./plugins/patternfly/pf-workshop"},
            })

        def separated_react(catalog):
            catalog["plugins"].append({
                "name": "pf-react",
                "source": {"source": "local", "path": "./plugins/patternfly/pf-react"},
            })

        for mutation in (missing, duplicate, bad_id, bad_path, escaping_path, bad_policy,
                         separated_workshop, separated_react):
            with self.subTest(mutation=mutation.__name__):
                catalog = copy.deepcopy(self.codex)
                mutation(catalog)
                with self.assertRaises(AssertionError):
                    self.check_catalog(catalog, self.claude)

    def test_rejects_patternfly_manifest_drift(self):
        def missing_root(manifest):
            manifest["skills"].pop()

        def duplicate_root(manifest):
            manifest["skills"].append(manifest["skills"][0])

        def bad_root(manifest):
            manifest["skills"][0] = "./pf-react/missing"

        def escaping_root(manifest):
            manifest["skills"][0] = "./pf-react/../pf-react/skills"

        def workshop_root(manifest):
            manifest["skills"].append("./pf-workshop/skills")

        def bad_name(manifest):
            manifest["name"] = "pf-react"

        def empty_description(manifest):
            manifest["description"] = ""

        for mutation in (missing_root, duplicate_root, bad_root, escaping_root, workshop_root,
                          bad_name, empty_description):
            with self.subTest(mutation=mutation.__name__):
                manifest = copy.deepcopy(self.patternfly)
                mutation(manifest)
                with self.assertRaises(AssertionError):
                    self.check_patternfly_manifest(manifest, self.patternfly_meta)


if __name__ == "__main__":
    unittest.main()
