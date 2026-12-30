#!/usr/bin/env bash
# Tests, builds, and publishes dist/ to the gh-pages branch that GitHub Pages serves.
node tools/touchtest.mjs "$(mktemp -d)"   # menus, steering and boost with emulated iPhone touches; stops the deploy if any fail
set -euo pipefail
cd "$(dirname "$0")/.."
npm test && npm run build
touch dist/.nojekyll
url=$(git remote get-url origin) sha=$(git rev-parse --short HEAD) name=$(git config user.name) mail=$(git config user.email)
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
if git clone -q --depth 1 --branch gh-pages "$url" "$tmp" 2>/dev/null; then find "$tmp" -mindepth 1 -maxdepth 1 ! -name .git ! -name builds -exec rm -rf {} + ; else git init -q -b gh-pages "$tmp"; git -C "$tmp" remote add origin "$url"; fi
cp -R dist/. "$tmp"/
git -C "$tmp" add -A
git -C "$tmp" -c user.name="$name" -c user.email="$mail" commit -qm "Publish $sha" || { echo "Nothing new to publish"; exit 0; }
git -C "$tmp" push -q origin gh-pages
echo "Published $sha"
