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
        cls.cursor = load(".cursor-plugin/marketplace.json")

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

    def check_catalog(self, codex, claude, cursor):
        # Keep plugin@marketplace IDs stable for existing Claude-compatible installs.
        self.assertEqual(codex["name"], claude["name"])
        self.assertEqual(cursor["name"], claude["name"])
        native = self.entries(codex)
        legacy = self.entries(claude)
        individual = self.entries(cursor)

        # Codex and Cursor cannot install the PatternFly meta-plugin's dependencies.
        self.assertIn("patternfly", legacy)
        self.assertEqual(set(individual), set(legacy) - {"patternfly"})
        self.assertEqual(set(native), set(individual))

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
            self.assertEqual(path, individual[name]["source"])
            self.assertEqual(plugin["policy"]["installation"], "AVAILABLE")
            self.assertEqual(plugin["policy"]["authentication"], "ON_INSTALL")
            self.assertEqual(plugin["category"], "Productivity")

    def test_repository_catalog(self):
        self.check_catalog(self.codex, self.claude, self.cursor)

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

        for mutation in (missing, duplicate, bad_id, bad_path, escaping_path, bad_policy):
            with self.subTest(mutation=mutation.__name__):
                catalog = copy.deepcopy(self.codex)
                mutation(catalog)
                with self.assertRaises(AssertionError):
                    self.check_catalog(catalog, self.claude, self.cursor)


if __name__ == "__main__":
    unittest.main()
