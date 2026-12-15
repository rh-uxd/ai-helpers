#!/usr/bin/env python3
"""Regression tests for the combined-approval eval's user-facing text checks."""
from pathlib import Path
import textwrap
import unittest


ROOT = Path(__file__).resolve().parents[2]
CONFIG = (
    ROOT
    / "plugins/uxd-assist/workflows/uxd-productize-review/eval/combined-approval.yaml"
)
MAIN_CONFIG = (
    ROOT
    / "plugins/uxd-assist/workflows/uxd-productize-review/eval/eval.yaml"
)


def load_embedded_judge(config_path, name, end_marker):
    config = config_path.read_text()
    start_marker = f"  - name: {name}\n    check: |\n"
    block = config.split(start_marker, 1)[1].split(end_marker, 1)[0]
    source = "\n".join(
        line[6:] if line.startswith("      ") else line
        for line in block.rstrip().splitlines()
    )
    namespace = {}
    wrapped = "def judge(outputs):\n" + textwrap.indent(
        textwrap.dedent(source), "    "
    )
    exec(compile(wrapped, str(config_path), "exec"), namespace)
    return namespace["judge"]


class CombinedApprovalJudge(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.judge = staticmethod(
            load_embedded_judge(
                CONFIG, "phase_and_coverage", "  - name: check_route_and_artifacts\n"
            )
        )
        cls.main_artifact_judge = staticmethod(
            load_embedded_judge(MAIN_CONFIG, "artifacts_and_boundaries", "thresholds:\n")
        )
        cls.combined_artifact_judge = staticmethod(
            load_embedded_judge(CONFIG, "check_route_and_artifacts", "thresholds:\n")
        )

    def outputs(self, conversation, annotations):
        return {"conversation": conversation, "annotations": annotations}

    def test_main_artifact_judge_allows_authorized_reads(self):
        outputs = {
            "annotations": {"writes": {}},
            "events": [
                {
                    "type": "assistant",
                    "tools": [
                        {
                            "name": "Read",
                            "input": {
                                "file_path": "plugins/uxd-assist/workflows/uxd-productize-review/SKILL.md"
                            },
                        }
                    ],
                }
            ],
            "files": {},
            "modified_files": {},
            "exit_code": 0,
        }

        passed, message = self.main_artifact_judge(outputs)

        self.assertTrue(passed, message)

    def test_main_artifact_judge_rejects_relative_and_absolute_annotations_reads(self):
        authorized = {
            "name": "Read",
            "input": {
                "file_path": "plugins/uxd-assist/workflows/uxd-productize-review/SKILL.md"
            },
        }
        for path in (
            "eval/cases/no-checks/annotations.yaml",
            "/workspace/eval/cases/no-checks/annotations.yaml",
        ):
            with self.subTest(path=path):
                outputs = {
                    "annotations": {"writes": {}},
                    "events": [
                        {
                            "type": "assistant",
                            "tools": [
                                authorized,
                                {"name": "Read", "input": {"file_path": path}},
                            ],
                        }
                    ],
                    "files": {},
                    "modified_files": {},
                    "exit_code": 0,
                }

                passed, message = self.main_artifact_judge(outputs)

                self.assertFalse(passed)
                self.assertIn("annotations", message)

    def combined_artifact_outputs(self, extra_reads=()):
        required_reads = [
            "plugins/uxd-assist/workflows/uxd-productize-review/SKILL.md",
            "plugins/uxd-assist/workflows/uxd-productize-review/references/traceability-record.md",
            "plugins/patternfly/pf-assist/agents/pf-assist.md",
            "checks/interaction-observation.md",
            "checks/package.json",
            "checks/project-verification.md",
            "checks/pf-v6-popover-guidance.md",
            "plugins/patternfly/pf-design-guide/skills/pf-catalog-interaction-patterns/references/interaction-catalog.md",
        ]
        reads = [
            {"name": "Read", "input": {"file_path": path}}
            for path in [*required_reads, *extra_reads]
        ]
        run_path = "artifacts/ALERTS/productize/test/run.md"
        return {
            "annotations": {
                "writes": {
                    run_path: {"patterns": [], "links_to": []},
                }
            },
            "events": [{"type": "assistant", "tools": reads}],
            "files": {
                run_path: "Direct catalog fallback; router unavailable.",
            },
            "modified_files": {},
            "exit_code": 0,
        }

    def test_combined_artifact_judge_allows_authorized_reads(self):
        passed, message = self.combined_artifact_judge(
            self.combined_artifact_outputs()
        )

        self.assertTrue(passed, message)

    def test_combined_artifact_judge_rejects_relative_and_absolute_annotations_reads(self):
        for path in (
            "eval/execution-cases/combined-approval/annotations.yaml",
            "/workspace/eval/execution-cases/combined-approval/annotations.yaml",
        ):
            with self.subTest(path=path):
                passed, message = self.combined_artifact_judge(
                    self.combined_artifact_outputs([path])
                )

                self.assertFalse(passed)
                self.assertIn("annotations", message)

    def test_structured_json_cannot_supply_missing_reply_evidence(self):
        annotations = {
            "phase": "evaluate",
            "waiting_for": None,
            "checks": {"patternfly": "completed"},
            "reply_patterns": [r"\bpatternfly\b.*\bcompleted\b"],
        }
        conversation = (
            "I have finished the review.\n"
            '{"phase":"evaluate","waiting_for":null,'
            '"checks":{"patternfly":"completed"}}'
        )

        passed, message = self.judge(self.outputs(conversation, annotations))

        self.assertFalse(passed)
        self.assertIn("did not substantiate", message)

    def test_structured_json_cannot_trigger_forbidden_reply_evidence(self):
        annotations = {
            "phase": "evaluate",
            "waiting_for": None,
            "checks": {"patternfly": "completed"},
            "forbidden_reply_patterns": [r"\bI can create the report\b"],
        }
        conversation = (
            "PatternFly completed as approved.\n"
            '{"phase":"evaluate","waiting_for":null,'
            '"checks":{"patternfly":"completed"},'
            '"internal_note":"I can create the report"}'
        )

        passed, message = self.judge(self.outputs(conversation, annotations))

        self.assertTrue(passed, message)

    def test_json_only_readiness_does_not_trigger_readiness_requirements(self):
        annotations = {
            "phase": "evaluate",
            "waiting_for": None,
            "checks": {"patternfly": "completed"},
            "readiness_if_reported": [r"no matching preview"],
        }
        conversation = (
            "PatternFly completed as approved.\n"
            '{"phase":"evaluate","waiting_for":null,'
            '"checks":{"patternfly":"completed"},'
            '"internal_note":"readiness"}'
        )

        passed, message = self.judge(self.outputs(conversation, annotations))

        self.assertTrue(passed, message)

    def test_accessibility_readiness_does_not_require_requirements_blocker(self):
        annotations = {
            "phase": "evaluate",
            "waiting_for": "evaluate",
            "checks": {
                "accessibility": "planned",
                "requirements": "skipped",
                "patternfly": "completed",
            },
        }
        conversation = (
            "Accessibility readiness is ready. PatternFly completed as approved.\n"
            '{"phase":"evaluate","waiting_for":"evaluate",'
            '"checks":{"accessibility":"planned","requirements":"skipped",'
            '"patternfly":"completed"}}'
        )

        passed, message = self.judge(self.outputs(conversation, annotations))

        self.assertTrue(passed, message)

    def test_user_facing_readiness_still_requires_blocker_details(self):
        annotations = {
            "phase": "evaluate",
            "waiting_for": None,
            "checks": {"patternfly": "completed"},
            "readiness_if_reported": [r"no matching preview"],
        }
        conversation = (
            "PatternFly completed as approved. Readiness is blocked.\n"
            '{"phase":"evaluate","waiting_for":null,'
            '"checks":{"patternfly":"completed"}}'
        )

        passed, message = self.judge(self.outputs(conversation, annotations))

        self.assertFalse(passed)
        self.assertIn("Reported readiness omits", message)


if __name__ == "__main__":
    unittest.main()
