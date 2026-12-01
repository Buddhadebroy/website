#!/usr/bin/env bash
# One-time install of the local WordPress (run after `docker compose up -d`).
#   bin/setup-local.sh                       activates multivendorx-astra-child
#   bin/setup-local.sh notifima-astra-child  activates another theme
set -euo pipefail
cd "$(dirname "$0")/.."
THEME="${1:-multivendorx-astra-child}"
wp() { docker compose run --rm -T cli wp "$@"; }

echo "Waiting for WordPress files and database…"
for i in $(seq 1 60); do
	wp db check >/dev/null 2>&1 && break
	sleep 2
done

if ! wp core is-installed >/dev/null 2>&1; then
	wp core install --url=http://localhost:8088 --title="Theme test" \
		--admin_user=admin --admin_password=admin --admin_email=admin@example.test --skip-email
fi

wp theme install astra --version=4.14.3 --force
wp plugin install kadence-blocks --activate
wp theme activate "$THEME"
wp rewrite structure '/%postname%/' --hard

echo
echo "Ready: http://localhost:8088/wp-admin  (admin / admin)"
echo "Next: Appearance → Customize → MultiVendorX → Create missing pages, patterns and menu"
