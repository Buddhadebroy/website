/**
 * One fixed port per website, for `npm run env:<site>`.
 * Kept clear of the ports other projects on this machine use: vulolabs-pro takes 8080-8089 (phpMyAdmin), 8888-8899
 * (wp-env) and 6006 (Storybook), and zyra takes 6006. Never reuse a number; give a new site the next one.
 */
export const PREVIEW_PORT = 4100;
export const SITE_PORTS: Record<string, number> = {
  catalogx: 4101,
  dualcube: 4102,
  multivendorx: 4103,
  notifima: 4104,
  purnendudash: 4105,
  thegreyparrots: 4106,
  vuloform: 4107,
  vulolabs: 4108,
  vulomail: 4109,
  vulopilot: 4110,
  techmonastic: 4111,
  "purnendudash-new": 4112,
};

/** A site's local WordPress (npm run wp:<site>): its website port + 100, e.g. vulopilot 4110 → 4210. */
export const wpPort = (site: string) => (SITE_PORTS[site] ? SITE_PORTS[site] + 100 : undefined);
/** Docker projects that existed before these commands; the others are website-wp-<site>. */
export const WP_PROJECTS: Record<string, string> = { vulopilot: "website-dev-vp" };
