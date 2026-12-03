/**
 * The site's sprite icons (Lucide drawings: check, globe, bell …) → the Kadence icon with the same meaning, from the
 * Feather set Kadence ships (kadence-feather.json, exported from Kadence Blocks' includes/icons-ico-array.php).
 * Lucide grew out of Feather, so the two draw the same shapes. Used for the icons of a Kadence Icon List, which can
 * only show Kadence's own icons; an icon with no match keeps the site's drawing in the text.
 */
import { readFileSync } from "node:fs";

const FEATHER = new Set(Object.keys(JSON.parse(readFileSync(new URL("./kadence-feather.json", import.meta.url), "utf8")) as Record<string, unknown>));

/** Site names whose Feather name differs. */
const ALIAS: Record<string, string> = {
  arrow: "arrowRight",
  chev: "chevronRight",
  tick: "check",
  checks: "checkCircle",
  checkbox: "checkSquare",
  chart: "barChart2",
  trend: "trendingUp",
  trenddown: "trendingDown",
  msg: "messageCircle",
  help: "helpCircle",
  catalog: "bookOpen",
  store: "shoppingBag",
  cart: "shoppingCart",
  card: "creditCard",
  badge: "award",
  crown: "award",
  sparkle: "star",
  alert: "alertCircle",
  lang: "globe",
  mailoff: "mail",
  package: "packageIcon",
  box: "packageIcon",
  pin: "mapPin",
  cal: "calendar",
  "calendar-days": "calendar",
  headset: "headphones",
  refresh: "refreshCw",
  dollar: "dollarSign",
  coins: "dollarSign",
  building: "briefcase",
  pdf: "fileText",
  ban: "slash",
  tri: "triangle",
  eyeoff: "eyeOff",
  share: "share2",
  fb: "facebook",
  ig: "instagram",
  xlogo: "twitter",
  yt: "youtube",
  speed: "activity",
  cursor: "mousePointer",
  grip: "moreVertical",
  sort: "list",
  plug: "power",
  rocket: "send",
  megaphone: "volume2",
  edit: "edit3",
  move: "move",
  brush: "edit2",
};

/** Kadence icon name (fe_…) for a sprite icon name, or undefined when Kadence has none. */
export function kadenceIcon(name: string): string | undefined {
  const camel = (s: string) => s.replace(/-(\w)/g, (_m, c: string) => c.toUpperCase());
  for (const n of [ALIAS[name], camel(name)]) if (n && FEATHER.has(`fe_${n}`)) return `fe_${n}`;
  return undefined;
}
