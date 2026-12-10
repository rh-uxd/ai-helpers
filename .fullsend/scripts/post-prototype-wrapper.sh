#!/usr/bin/env bash
# post-prototype-wrapper.sh — Build the React prototype, then run the
# upstream post-code post-script.
#
# The sandbox cannot run npm (network blocked). This wrapper runs on
# the CI runner where npm works. It builds the React prototype from
# the agent's src/ files, commits the dist/ output, then delegates
# to the generated post-prototype.sh for branch push and PR creation.

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_DIR="${REPO_DIR:-repo}"

# Build the React prototype if src/ exists
PROTO_DIR=$(find "${REPO_DIR}/artifacts" -name "package.json" -path "*/prototype/*" -not -path "*/node_modules/*" 2>/dev/null | head -1 | xargs -r dirname)

if [[ -n "${PROTO_DIR}" && -d "${PROTO_DIR}/src" ]]; then
  echo "Building React prototype in ${PROTO_DIR}..."
  cd "${PROTO_DIR}"

  if [[ -f "package-lock.json" ]]; then
    npm ci --no-audit --no-fund 2>&1 | tail -3
  else
    npm install --no-audit --no-fund 2>&1 | tail -3
  fi

  rm -rf dist
  npm run build 2>&1 | tail -5

  if [[ -d "dist" && -f "dist/index.html" ]]; then
    echo "React build succeeded"
    cd "${OLDPWD}"
    cd "${REPO_DIR}"
    git add -f "${PROTO_DIR#${REPO_DIR}/}/dist/"
    git commit --amend --no-edit
    cd "${OLDPWD}"
  else
    echo "WARNING: React build did not produce dist/index.html. Continuing without build output."
    cd "${OLDPWD}"
  fi
else
  echo "No React prototype found to build. Continuing."
fi

# Delegate to the upstream post-script
exec "${SCRIPT_DIR}/post-prototype.sh" "$@"
