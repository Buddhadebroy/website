#!/usr/bin/env bash
# Runs in the wp-cli container: installs WordPress (once), Astra, Kadence Blocks, the site's child theme and
# every page from /kit/kadence-code/<site>/.build/manifest.json (/kit = theme/). Pages are updated in place (by slug), never duplicated.
set -euo pipefail
SITE=$1 URL=$2
K=/kit/kadence-code/$SITE
M=$K/.build/manifest.json
for i in $(seq 60); do wp db check >/dev/null 2>&1 && break; sleep 2; done
if ! wp core is-installed 2>/dev/null; then
  wp core install --url="$URL" --title="$SITE (dev)" --admin_user=admin --admin_password=admin --admin_email=dev@example.com --skip-email
  # WordPress's own draft "Privacy Policy" holds that address: the site's page would become /privacy-policy-2/.
  wp post delete "$(wp option get wp_page_for_privacy_policy)" --force >/dev/null 2>&1 || true
fi
wp option update siteurl "$URL" >/dev/null; wp option update home "$URL" >/dev/null
wp rewrite structure '/%postname%/' >/dev/null
wp eval 'if ( ! file_exists( ABSPATH . ".htaccess" ) ) file_put_contents( ABSPATH . ".htaccess", "# BEGIN WordPress\nRewriteEngine On\nRewriteBase /\nRewriteRule ^index\\.php$ - [L]\nRewriteCond %{REQUEST_FILENAME} !-f\nRewriteCond %{REQUEST_FILENAME} !-d\nRewriteRule . /index.php [L]\n# END WordPress\n" );'
wp theme is-installed astra || wp theme install astra
wp plugin is-installed kadence-blocks || wp plugin install kadence-blocks
wp plugin activate kadence-blocks >/dev/null
# FAQ blocks (the converter's faq.ts, the blog posts) are VuloPilot's (vulopilot/faq): the real plugin from /vulopilot
# (VULOPILOT_DIR, a built copy), else a stand-in with the same block and markup (fixtures/vulopilot-faq-stub.php).
# Rank Math and Spectra are not used.
if [ -f /vulopilot/vulopilot.php ]; then
  rm -rf wp-content/plugins/vulopilot && mkdir -p wp-content/plugins/vulopilot
  tar -C /vulopilot --exclude=./node_modules --exclude=./.cache --exclude=./src --exclude=./docs --exclude=./.git -cf - . | tar -C wp-content/plugins/vulopilot -xf -
  wp plugin is-active vulopilot-faq-stub 2>/dev/null && wp plugin deactivate vulopilot-faq-stub >/dev/null
  wp plugin activate vulopilot >/dev/null && echo "VuloPilot: $(wp plugin get vulopilot --field=version)"
else
  cp /fixtures/vulopilot-faq-stub.php wp-content/plugins/vulopilot-faq-stub.php
  wp plugin activate vulopilot-faq-stub >/dev/null
  echo "VuloPilot not found (VULOPILOT_DIR): its FAQ block is the stand-in"
fi
for p in seo-by-rank-math ultimate-addons-for-gutenberg; do wp plugin is-active "$p" 2>/dev/null && wp plugin deactivate "$p" >/dev/null; done
# Sample posts, so Kadence Posts has something to show.
if [ "$(wp post list --post_type=post --format=count)" -lt 9 ]; then
  for i in 1 2 3 4 5 6 7 8 9; do wp post create --post_type=post --post_status=publish --post_title="Sample article $i: choosing a marketplace model" --post_content='Products, bookings or services: how the biggest marketplace models work, and which one fits your idea best when you start.' >/dev/null; done
fi
# The Astra Child theme, with this site's brand selected (Customize → Website Brand).
wp theme install /kit/astra-child.zip --force --activate
wp theme mod set astra_child_brand "$SITE" >/dev/null
# The theme's earlier name.
wp theme is-installed universal-astra-child && wp theme delete universal-astra-child >/dev/null || true
# The site's images into the Media Library (the user uploads theme/kadence-code/<site>/images/ the same way): each
# file once, by name. As admin, so SVG logos are accepted (inc/media.php).
if [ -d "$K/images" ]; then
  for f in "$K"/images/*; do
    [ -f "$f" ] || continue
    n=$(basename "$f")
    have=$(wp db query "SELECT COUNT(*) FROM $(wp db prefix)postmeta WHERE meta_key='_wp_attached_file' AND (meta_value='$n' OR meta_value LIKE '%/$n')" --skip-column-names 2>/dev/null || echo 0)
    [ "$have" = 0 ] && wp media import "$f" --user=admin --porcelain >/dev/null
  done
  echo "media: $(ls "$K"/images | wc -l) images"
fi
# The site's settings, as the user imports them (Customize → Website Brand → Import): the import file, without its pages
# (created below, as before).
wp eval '$r = astra_child_import( (string) file_get_contents( "'"$K/$SITE-import.json.gz"'" ), array( "pages" => false, "select" => true ) ); echo is_wp_error( $r ) ? "import: " . $r->get_error_message() . "\n" : "import: settings of " . $r["label"] . "\n";'
# Pages: from theme/kadence-code/<site>/<page>.html when the build left them there, else from the import file (its
# "pages", as Customize → Website Brand → Import does with "Create pages" and "Replace pages" ticked).
if ls "$K"/*.html >/dev/null 2>&1; then
  # Pages from the manifest.
  # Parents first: a slug like "features/security" is the page "security" under the page "features" (the live address).
  php -r '$m=json_decode(file_get_contents("'$M'"),true); $p=$m["pages"]; usort($p,function($a,$b){return substr_count($a["slug"],"/")<=>substr_count($b["slug"],"/");}); foreach($p as $p) echo $p["slug"],"\t",$p["title"],"\t",$p["file"],"\t",(empty($p["frontPage"])?0:1),"\n";' |
  while IFS=$'\t' read -r slug title file front; do
    name=${slug##*/}
    parent=0
    if [ "$name" != "$slug" ]; then
      parent=$(wp post list --post_type=page --pagename="${slug%/*}" --field=ID --post_status=any | head -1)
      id=$(wp post list --post_type=page --pagename="$slug" --field=ID --post_status=any | head -1)
    else
      id=$(wp post list --post_type=page --name="$slug" --field=ID --post_status=any | head -1)
    fi
    if [ -n "$id" ]; then
      wp post update "$id" "$K/$file" --post_title="$title" --post_status=publish ${parent:+--post_parent=$parent} >/dev/null
    else
      id=$(wp post create "$K/$file" --post_type=page --post_status=publish --post_name="$name" --post_parent="${parent:-0}" --post_title="$title" --porcelain)
    fi
    if [ "$front" = 1 ]; then wp option update show_on_front page >/dev/null; wp option update page_on_front "$id" >/dev/null; fi
  done
else
  wp eval --user=admin '$r = astra_child_import( (string) file_get_contents( "'"$K/$SITE-import.json.gz"'" ), array( "pages" => true, "overwrite" => true, "select" => true ) ); echo is_wp_error( $r ) ? "pages: " . $r->get_error_message() . "\n" : "pages from the import file: " . count( $r["pages"] ) . "\n";'
fi
# Pages that are WooCommerce products (manifest "products"): the product with its description and sample plans.
if php -r 'exit(empty(json_decode(file_get_contents("'$M'"),true)["products"])?1:0);'; then
  wp plugin is-installed woocommerce || wp plugin install woocommerce
  wp plugin is-active woocommerce || wp plugin activate woocommerce >/dev/null
  wp eval-file /fixtures/products.php "$K" --user=admin
fi
# Blog posts in the site's single-post design (manifest "posts": the article body from theme/kadence-code/<site>/posts/).
php -r '$m=json_decode(file_get_contents("'$M'"),true); foreach(($m["posts"]??array()) as $p) echo $p["key"],"\t",$p["title"],"\t",$p["file"],"\t",($p["category"]?:"Uncategorized"),"\t",$p["excerpt"],"\n";' |
while IFS=$'\t' read -r key title file cat excerpt; do
  catid=$(wp term list category --name="$cat" --field=term_id | head -1)
  [ -z "$catid" ] && catid=$(wp term create category "$cat" --porcelain)
  # A page left with the same address (the article pasted as a page before) would be shown instead of the post.
  for old in $(wp post list --post_type=page --name="$key" --field=ID --post_status=any); do wp post delete "$old" --force >/dev/null; done
  id=$(wp post list --post_type=post --name="$key" --field=ID --post_status=any | head -1)
  if [ -n "$id" ]; then
    wp post update "$id" "$K/$file" --post_title="$title" --post_excerpt="$excerpt" --post_category="$catid" --post_status=publish --post_author=1 >/dev/null
  else
    wp post create "$K/$file" --post_type=post --post_status=publish --post_name="$key" --post_title="$title" --post_excerpt="$excerpt" --post_category="$catid" --post_author=1 >/dev/null
  fi
done
# Header (Astra settings), menu, mega menus and footer: made fresh from the theme on every run (throwaway dev site).
wp eval '
$b = Astra_Child_Brand::all()["'"${SITE}"'"];
$p = $b->prefix;
$footer = $b->data( "theme" )["footerPattern"] ?? "";
// Also the header pattern and Kadence navigation of older builds.
foreach ( get_posts( array( "post_type" => array( "wp_block", $p . "_mega", "kadence_navigation" ), "numberposts" => -1, "post_status" => "any" ) ) as $post ) {
  if ( "wp_block" !== $post->post_type || get_post_meta( $post->ID, "_" . $p . "_shared_key", true ) || in_array( $post->post_title, array( $footer, $b->label . " Header" ), true ) ) wp_delete_post( $post->ID, true );
}
$menu = wp_get_nav_menu_object( $b->label . " Menu" );
if ( $menu ) wp_delete_nav_menu( $menu->term_id );
delete_option( $p . "_astra_done" ); delete_option( $p . "_fonts_done" ); remove_theme_mod( "custom_logo" );
// The menu locations and logo too: the brand used before would stay in them (setup_header fills only empty ones;
// WordPress reads the logo from the site_logo option when it is set).
remove_theme_mod( "nav_menu_locations" ); delete_option( "site_logo" );
update_option( $p . "_header_done", 1, false );
echo "created: " . implode( ", ", array_merge( $b->setup_header( true ), $b->setup_shared() ) ) . "\n";'
echo "pages: $(wp post list --post_type=page --format=count)"
