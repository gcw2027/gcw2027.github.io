#!/bin/bash
set -e
cd "$(dirname "$0")"
if [ "${1:-}" = "--offline" ]; then open index.html; exit; fi
port="${1:-8000}"
command -v python3 >/dev/null || { echo 'Python 3 not found; use bash preview.sh --offline'; exit 1; }
echo "Preview: http://127.0.0.1:$port/ (Ctrl+C to stop). No files are uploaded."
python3 -m http.server "$port" --bind 127.0.0.1
