#!/usr/bin/env bash
# Deploy the Hobartics website to Netlify Free with the Netlify CLI.
#
# First time:  npx netlify login        (or set NETLIFY_AUTH_TOKEN)
# Every time:  bash deploy-netlify.sh
# Dry run:     bash deploy-netlify.sh --dry-run
#
# Set NETLIFY_SITE_NAME to choose the *.netlify.app name on the first deploy.
# Set NETLIFY_AUTH_TOKEN to deploy without a browser login.

set -euo pipefail

SITE_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
STAGE="$SITE_DIR/.netlify-dist"
SITE_NAME="${NETLIFY_SITE_NAME:-hobartics37028}"
DRY=0
[ "${1:-}" = "--dry-run" ] && DRY=1

mkdir -p "$STAGE"
rm -rf "${STAGE:?}/"*
for item in index.html drivecoach.html styles.css main.js robots.txt sitemap.xml site.webmanifest netlify.toml favicon.ico favicon-*.png apple-touch-icon.png android-chrome-*.png assets; do
  [ -e "$SITE_DIR/$item" ] && cp -r "$SITE_DIR/$item" "$STAGE/"
done

echo "Staged files in .netlify-dist:"
find "$STAGE" -type f | sed "s|$SITE_DIR/||" | sort
echo

if [ "$DRY" = "1" ]; then
  echo "Dry run only. Nothing was uploaded."
  echo "It would run: npx --yes netlify-cli deploy --dir=\"$STAGE\" --prod"
  exit 0
fi

if ! command -v npx >/dev/null 2>&1; then
  echo "npx was not found. Install Node.js LTS first (https://nodejs.org),"
  echo "then open a new terminal and run this script again."
  echo "No Node.js? Use the zip file instead: drag hobartics-netlify.zip into https://app.netlify.com/drop"
  exit 1
fi

if [ -z "${NETLIFY_AUTH_TOKEN:-}" ]; then
  echo "No NETLIFY_AUTH_TOKEN found. The Netlify CLI will ask you to log in with a browser."
fi

if [ ! -f "$SITE_DIR/.netlify/state.json" ]; then
  echo "First deploy: when Netlify asks, choose 'Create & configure a new site' and use the name $SITE_NAME"
  echo "(the address becomes https://$SITE_NAME.netlify.app if that name is free)."
fi

npx --yes netlify-cli deploy --dir="$STAGE" --prod

echo
echo "Done. If this was your first deploy, update the canonical links, share tags, robots.txt and sitemap.xml:"
echo "  bash set-site-url.sh https://<your-site>.netlify.app"
echo "  bash deploy-netlify.sh"
