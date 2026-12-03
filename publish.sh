#!/bin/bash
set -e
cd "$(dirname "$0")"
git rev-parse --is-inside-work-tree >/dev/null 2>&1 || { echo 'Initialize the repository first.'; exit 1; }
git remote get-url origin >/dev/null || { echo 'Configure origin first.'; exit 1; }
[ "$(git branch --show-current)" = main ] || { echo 'Switch to main before publishing.'; exit 1; }
if ! grep -Eq 'demoMode:[[:space:]]*false' config.js || grep -Eq '^[[:space:]]*demoMode:[[:space:]]*true' config.js; then echo 'Set demoMode: false before publishing.'; exit 1; fi
if command -v node >/dev/null; then node --check config.js; node --check site.js; node --check config-zh.js; fi
git status --short
printf 'Publish all changes in this dedicated site repository to origin/main? [y/N] '
read -r answer
case "$answer" in y|Y|yes|YES) ;; *) echo 'Cancelled.'; exit 0;; esac
git add -A
if ! git diff --cached --quiet; then git commit -m "${1:-Update conference website}"; fi
git push -u origin main
