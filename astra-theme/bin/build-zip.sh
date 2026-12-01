#!/usr/bin/env bash
# Build an installable zip of a child theme.
#   bin/build-zip.sh multivendorx-astra-child   -> dist/multivendorx-astra-child-<version>.zip
#   bin/build-zip.sh all                        -> every *-astra-child theme
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
DIST="$ROOT/dist"
mkdir -p "$DIST"

build() {
	local slug="${1%/}"
	local dir="$ROOT/$slug"
	[ -f "$dir/style.css" ] || { echo "✗ $slug: no style.css (is it a theme folder?)"; return 1; }

	local version
	version="$(grep -m1 -iE '^\s*Version:' "$dir/style.css" | sed -E 's/.*Version:\s*//I' | tr -d '[:space:]\r')"
	[ -n "$version" ] || { echo "✗ $slug: no Version: in style.css"; return 1; }

	# Required files
	for f in style.css functions.php; do
		[ -f "$dir/$f" ] || { echo "✗ $slug: missing $f"; return 1; }
	done
	ls "$dir"/screenshot.* >/dev/null 2>&1 || echo "! $slug: no screenshot.png/jpg"

	# PHP syntax check
	if command -v php >/dev/null; then
		local bad=0
		while IFS= read -r -d '' f; do
			php -l "$f" >/dev/null 2>&1 || { php -l "$f"; bad=1; }
		done < <(find "$dir" -name '*.php' -print0)
		[ "$bad" = 0 ] || { echo "✗ $slug: PHP syntax errors"; return 1; }
	fi

	# Warn about empty files (they are left out of the zip)
	find "$dir" -type f -empty -printf "! empty file skipped: %P\n"

	local out="$DIST/$slug-$version.zip"
	rm -f "$out"
	( cd "$ROOT" && find "$slug" -type f ! -empty \
		! -name '.DS_Store' ! -name '*.map' ! -name '*.zip' ! -name '*.log' \
		! -path '*/node_modules/*' ! -path '*/.git/*' ! -path '*/__pycache__/*' \
		| sort | zip -q -X "$out" -@ )

	local count size
	count="$(unzip -Z1 "$out" | wc -l)"
	size="$(du -h "$out" | cut -f1)"
	echo "✓ $slug $version → dist/$(basename "$out")  ($count files, $size)"
}

if [ "${1:-}" = "" ]; then
	echo "Usage: bin/build-zip.sh <theme-folder>|all"; exit 1
elif [ "$1" = "all" ]; then
	for d in "$ROOT"/*-astra-child/; do build "$(basename "$d")" || true; done
else
	build "$1"
fi
