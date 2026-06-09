#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"

if [[ ! -f "index.html" ]]; then
  echo "Error: index.html not found in $(pwd)"
  echo "Make sure you are in the project folder and have pulled the latest code:"
  echo "  git pull origin main"
  exit 1
fi

PORT="${1:-8080}"

if command -v python3 >/dev/null 2>&1; then
  echo "Starting wedding site at http://localhost:${PORT}"
  echo "Press Ctrl+C to stop."
  exec python3 -m http.server "$PORT"
elif command -v python >/dev/null 2>&1; then
  echo "Starting wedding site at http://localhost:${PORT}"
  echo "Press Ctrl+C to stop."
  exec python -m http.server "$PORT"
elif command -v npx >/dev/null 2>&1; then
  echo "Starting wedding site at http://localhost:${PORT}"
  echo "Press Ctrl+C to stop."
  exec npx --yes serve -l "$PORT"
else
  echo "Error: Install Python 3 or Node.js to run a local server."
  echo "Alternatively, open index.html directly in your browser."
  exit 1
fi
