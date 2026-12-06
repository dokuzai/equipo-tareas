#!/usr/bin/env bash
# Build and publish dist/ to the gh-pages branch (GitHub Pages source: branch gh-pages, folder /).
# Used because the current gh token has no `workflow` scope. To use GitHub Actions instead,
# copy deploy/pages.yml.example to .github/workflows/pages.yml (needs a token with `workflow` scope)
# and switch Pages source to "GitHub Actions".
set -euo pipefail
cd "$(dirname "$0")/.."
REPO_URL=$(git remote get-url origin)
REPO_NAME=$(basename -s .git "$REPO_URL")
OWNER=$(basename "$(dirname "$REPO_URL")")
export SITE_BASE="/${REPO_NAME}" SITE_ORIGIN="https://${OWNER}.github.io"
npm run build
TMP=$(mktemp -d)
cp -r dist/. "$TMP"/
touch "$TMP/.nojekyll"
cd "$TMP"
git init -q -b gh-pages
git add -A
git -c user.name="${GIT_AUTHOR_NAME:-dokuzai}" -c user.email="${GIT_AUTHOR_EMAIL:-dokuzai@users.noreply.github.com}" commit -qm "Deploy $(date -u +%Y-%m-%dT%H:%M:%SZ)"
git push -f "$REPO_URL" gh-pages
echo "Published to https://${OWNER}.github.io/${REPO_NAME}/"
