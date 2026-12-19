#!/usr/bin/env bash
# Change the public base URL in the site files.
# It updates canonical links, share tags (og:url, og:image, twitter:image), robots.txt and sitemap.xml.
#
# Examples:
#   bash set-site-url.sh https://hobartics37028.netlify.app
#   bash set-site-url.sh https://hobarticsftc.com
#
# The current base URL is kept in the file .site-url, so run this again each time the address changes.

set -euo pipefail

NEW="${1:-}"
if [ -z "$NEW" ]; then
  echo "Usage: bash set-site-url.sh https://your-site.netlify.app"
  exit 1
fi

NEW="${NEW%/}/"
SITE_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
STATE="$SITE_DIR/.site-url"
[ -f "$STATE" ] || { echo "Missing $STATE (the current base URL)."; exit 1; }
OLD="$(tr -d '\r\n' < "$STATE")"
OLD="${OLD%/}/"

if [ "$OLD" = "$NEW" ]; then
  echo "The site files already use $NEW"
  exit 0
fi

esc_old="${OLD//./\\.}"
esc_old="${esc_old//\//\\/}"
esc_new="${NEW//\\/\\\\}"
esc_new="${esc_new//&/\\&}"
esc_new="${esc_new//\//\\/}"

for f in index.html drivecoach.html robots.txt sitemap.xml; do
  sed -i "s|${esc_old}|${esc_new}|g" "$SITE_DIR/$f"
  echo "Updated $f"
done

printf '%s\n' "$NEW" > "$STATE"
echo "Base URL is now $NEW"
echo "Next: run bash deploy-netlify.sh to publish the change."
