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


def load_phase_judge():
    config = CONFIG.read_text()
    start_marker = "  - name: phase_and_coverage\n    check: |\n"
    end_marker = "  - name: check_route_and_artifacts\n"
    block = config.split(start_marker, 1)[1].split(end_marker, 1)[0]
    source = "\n".join(
        line[6:] if line.startswith("      ") else line
        for line in block.rstrip().splitlines()
    )
    namespace = {}
    wrapped = "def judge(outputs):\n" + textwrap.indent(
        textwrap.dedent(source), "    "
    )
    exec(compile(wrapped, str(CONFIG), "exec"), namespace)
    return namespace["judge"]


class CombinedApprovalJudge(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.judge = staticmethod(load_phase_judge())

    def outputs(self, conversation, annotations):
        return {"conversation": conversation, "annotations": annotations}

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
