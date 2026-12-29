"""Run with python3 -m unittest discover -s tests from the skill directory."""
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest


SCRIPT = Path(__file__).resolve().parents[1] / "scripts/verify.py"


class VerifyTest(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)
        self.guide = self.root / "rules.md"
        self.guide.write_bytes(b"# Theme\r\nUse secondary for Cancel.\r\n")
        self.target = self.root / "Edit [v2].tsx"
        self.target.write_text("Dialog\nsecondary\nFooter\n")
        self.args = ["--guide", self.guide.name, "--rule-line", "2",
                     "--rule", "Use secondary for Cancel.", "--target", self.target.name]

    def git(self, *args):
        subprocess.run(["git", "-c", "user.email=test@example.org", "-c", "user.name=Test",
                        "-c", "commit.gpgsign=false", *args], cwd=self.root, check=True)

    def check(self, *args, rejected=False):
        run = subprocess.run([sys.executable, SCRIPT, *args], cwd=self.root,
                             text=True, capture_output=True)
        self.assertEqual(run.returncode, 2 if rejected else 0, run.stderr)
        if rejected:
            self.assertEqual(run.stdout, "")
        else:
            return json.loads(run.stdout)

    def test_local_rule_and_stale_guide(self):
        args = [*self.args, "--line", "2", "--excerpt", "secondary"]
        receipt = self.check(*args)
        (self.root / "receipt.json").write_text(json.dumps(receipt))
        self.check(*args, "--expect", "receipt.json")
        self.guide.write_bytes(self.guide.read_bytes().replace(b"\r\n", b"\n"))
        self.check(*args, "--expect", "receipt.json", rejected=True)
        self.guide.write_text("# Theme\nOther rule\n")
        self.check(*args, rejected=True)

    def test_committed_scope(self):
        self.git("init", "-q")
        self.git("add", ".")
        self.git("commit", "-qm", "base")
        self.git("tag", "baseline")
        self.target.write_text("Dialog\nprimary\nFooter\n")
        self.git("commit", "-qam", "change")
        self.target.write_text("Dialog\nworking copy only\nFooter\n")
        args = [*self.args, "--base", "baseline"]
        new = [*args, "--line", "2", "--excerpt", "primary"]
        receipt = self.check(*new)
        self.check(*args, "--line", "2", "--side", "old", "--excerpt", "secondary")
        self.check(*args, "--line", "1", "--excerpt", "Dialog", rejected=True)
        self.check(*args, "--line", "2", "--excerpt", "working copy only", rejected=True)
        (self.root / "receipt.json").write_text(json.dumps(receipt))
        self.git("commit", "-qm", "new head", "--allow-empty")
        self.check(*new, "--expect", "receipt.json", rejected=True)

    def test_binary_identity_and_path_boundaries(self):
        image = self.root / "shot.png"
        image.write_bytes(b"\x89PNG\r\n\x1a\n")
        self.assertEqual(set(self.check("--fingerprint", image.name)), {"file", "sha256"})
        (self.root / "alias").symlink_to(image)
        for path in ["alias", "../outside", "missing", str(image)]:
            self.check("--fingerprint", path, rejected=True)
