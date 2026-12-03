#!/usr/bin/env bash
# Runs in the wp-cli container: installs WordPress (once), Astra, Kadence Blocks, the site's child theme and
# every page from /kit/<site>/.build/manifest.json (/kit = delivery/). Pages are updated in place (by slug), never duplicated.
set -euo pipefail
SITE=$1 URL=$2
K=/kit/$SITE
M=$K/.build/manifest.json
for i in $(seq 60); do wp db check >/dev/null 2>&1 && break; sleep 2; done
if ! wp core is-installed 2>/dev/null; then
  wp core install --url="$URL" --title="$SITE (dev)" --admin_user=admin --admin_password=admin --admin_email=dev@example.com --skip-email
fi
wp option update siteurl "$URL" >/dev/null; wp option update home "$URL" >/dev/null
wp rewrite structure '/%postname%/' >/dev/null
wp eval 'if ( ! file_exists( ABSPATH . ".htaccess" ) ) file_put_contents( ABSPATH . ".htaccess", "# BEGIN WordPress\nRewriteEngine On\nRewriteBase /\nRewriteRule ^index\\.php$ - [L]\nRewriteCond %{REQUEST_FILENAME} !-f\nRewriteCond %{REQUEST_FILENAME} !-d\nRewriteRule . /index.php [L]\n# END WordPress\n" );'
wp theme is-installed astra || wp theme install astra
wp plugin is-installed kadence-blocks || wp plugin install kadence-blocks
wp plugin activate kadence-blocks >/dev/null
# The canonical Universal Astra Child theme, with this site's brand selected (Customize → Website Brand).
wp theme install /kit/universal-astra-child/universal-astra-child.zip --force --activate
wp theme mod set uac_active_brand "$SITE" >/dev/null
# Pages from the manifest.
php -r '$m=json_decode(file_get_contents("'$M'"),true); foreach($m["pages"] as $p) echo $p["slug"],"\t",$p["title"],"\t",$p["file"],"\t",(empty($p["frontPage"])?0:1),"\n";' |
while IFS=$'\t' read -r slug title file front; do
  id=$(wp post list --post_type=page --name="$slug" --field=ID --post_status=any | head -1)
  if [ -n "$id" ]; then
    wp post update "$id" "$K/$file" --post_title="$title" --post_status=publish >/dev/null
  else
    id=$(wp post create "$K/$file" --post_type=page --post_status=publish --post_name="$slug" --post_title="$title" --porcelain)
  fi
  if [ "$front" = 1 ]; then wp option update show_on_front page >/dev/null; wp option update page_on_front "$id" >/dev/null; fi
done
# Header (Astra settings), menu, mega menus and footer: made fresh from the theme on every run (throwaway dev site).
PREFIX=$(php -r 'echo json_decode(file_get_contents("'$M'"),true)["prefix"];')
wp eval '
$p = "'"${PREFIX}"'";
$t = $p . "_data";
$t = $t( "theme" );
$site = json_decode( file_get_contents( "'$M'" ), true )["site"];
// Also the header pattern and Kadence navigation of older builds.
foreach ( get_posts( array( "post_type" => array( "wp_block", $p . "_mega", "kadence_navigation" ), "numberposts" => -1, "post_status" => "any" ) ) as $post ) {
  if ( "wp_block" !== $post->post_type || get_post_meta( $post->ID, "_" . $p . "_shared_key", true ) || in_array( $post->post_title, array( $t["footerPattern"] ?? "", $site . " Header" ), true ) ) wp_delete_post( $post->ID, true );
}
$menu = wp_get_nav_menu_object( $site . " Menu" );
if ( $menu ) wp_delete_nav_menu( $menu->term_id );
delete_option( $p . "_astra_done" );
update_option( $p . "_header_done", 1, false );
$setup = $p . "_setup_header";
$shared = $p . "_setup_shared";
echo "created: " . implode( ", ", array_merge( $setup( true ), $shared() ) ) . "\n";'
echo "pages: $(wp post list --post_type=page --format=count)"
