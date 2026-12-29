"""Check one exact citation pair, or fingerprint a local binary. No writes."""
import argparse
import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys


def local(path):
    relative = Path(path)
    if relative.is_absolute() or ".." in relative.parts or not relative.name:
        raise ValueError("use a workspace-relative file path")
    if any(p.is_symlink() for p in (relative, *relative.parents)):
        raise ValueError("symlinks are not supported")
    if not relative.is_file():
        raise ValueError(f"missing file: {path}")
    return relative.read_bytes()


def digest(data):
    return hashlib.sha256(data).hexdigest()


def git(*args):
    return subprocess.run(
        ["git", "--no-pager", "--literal-pathspecs", *args],
        check=True, stdout=subprocess.PIPE,
    ).stdout


def commit(ref):
    return git("rev-parse", "--verify", "--end-of-options", ref + "^{commit}").decode().strip()


def changed_source(path, base, head, side, line):
    if git("rev-parse", "--show-prefix").strip():
        raise ValueError("run from the repository root")
    if not Path(path).parts or Path(path).is_absolute() or ".." in Path(path).parts:
        raise ValueError("expected a repository-relative target")
    head = commit(head)
    bases = git("merge-base", "--all", commit(base), head).decode().splitlines()
    if len(bases) != 1:
        raise ValueError("expected a unique merge base")
    start = bases[0]
    rev = start if side == "old" else head
    entry = git("ls-tree", "-z", rev, "--", path)
    if not entry.startswith((b"100644 blob ", b"100755 blob ")):
        raise ValueError("target must be a committed regular file on the cited side")
    diff = git("diff", "--no-ext-diff", "--no-textconv", "--no-color",
               "--no-renames", "-U0", "--inter-hunk-context=0", start, head, "--", path)
    for hunk in re.finditer(rb"^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@", diff, re.M):
        offset, count = hunk.group(1, 2) if side == "old" else hunk.group(3, 4)
        if int(offset) <= line < int(offset) + int(count or 1):
            return git("cat-file", "blob", f"{rev}:{path}"), {
                "merge_base": start, "head": head, "side": side,
            }
    raise ValueError("cited line is not changed on that side")


def check_line(data, line, quote):
    lines = data.decode("utf-8-sig").split("\n")
    if not quote.strip() or not 1 <= line <= len(lines) or quote not in lines[line-1].removesuffix("\r"):
        raise ValueError(f"not an exact excerpt at line {line}")


def verify(args):
    if args.fingerprint:
        if any(v is not None for k, v in vars(args).items() if k not in ("fingerprint", "expect")):
            raise ValueError("fingerprint mode cannot verify citations")
        return {"file": args.fingerprint, "sha256": digest(local(args.fingerprint))}
    if not all((args.guide, args.rule_line, args.rule, args.target, args.line, args.excerpt)):
        raise ValueError("supply guide, rule-line, rule, target, line and excerpt")
    guide = local(args.guide)
    check_line(guide, args.rule_line, args.rule)
    if args.base:
        target, scope = changed_source(args.target, args.base, args.head or "HEAD",
                                       args.side or "new", args.line)
    else:
        if args.side or args.head:
            raise ValueError("head and side require a base")
        target, scope = local(args.target), {"side": "working-copy"}
    check_line(target, args.line, args.excerpt)
    return {
        **scope,
        "guide": args.guide, "guide_sha256": digest(guide),
        "rule_line": args.rule_line, "rule": args.rule,
        "target": args.target, "target_sha256": digest(target),
        "line": args.line, "excerpt": args.excerpt,
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    for name in ("guide", "rule", "target", "excerpt", "base", "head", "fingerprint", "expect"):
        parser.add_argument("--" + name)
    parser.add_argument("--side", choices=("old", "new"))
    parser.add_argument("--rule-line", type=int)
    parser.add_argument("--line", type=int)
    args = parser.parse_args()
    try:
        record = verify(args)
        if args.expect and json.loads(local(args.expect)) != record:
            raise ValueError("evidence or scope differs from previous receipt")
    except (ValueError, OSError, subprocess.CalledProcessError) as exc:
        print(f"Not verified: {exc}", file=sys.stderr)
        return 2
    print(json.dumps(record, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
