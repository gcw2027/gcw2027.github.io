#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
url='https://studyathkustgz.hkust-gz.edu.cn/uploadfile/2025/05/07/15-01-40/image.jpeg'
mkdir -p assets/documents
tmp=$(mktemp assets/documents/campus-map.XXXXXX)
trap 'rm -f "$tmp"' EXIT
curl -fL --connect-timeout 15 --max-time 120 "$url" -o "$tmp"
if ! file -b "$tmp" | grep -qi 'JPEG image'; then echo 'Downloaded file is not a JPEG image.' >&2; exit 1; fi
mv "$tmp" assets/documents/campus-map.jpg
printf 'Campus map saved to assets/documents/campus-map.jpg\n'
