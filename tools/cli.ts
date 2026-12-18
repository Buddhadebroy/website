/**
 * The converter. Claude runs it when the user asks for a site's zip ("give me the zip", "convert theme <site>"); the
 * user does not run it. Output: the brand's files in theme/astra-child/, theme/astra-child.zip,
 * and theme/kadence-code/<site>/ (<page>.html, mega-menus/, GUIDE.md).
 *
 *   npx tsx tools/cli.ts site  <site|all> [page …]              HTML site (step 1)
 *   npx tsx tools/cli.ts theme <site|all> [--site-url URL]  theme zip + Kadence code + GUIDE.md; raises the theme
 *                                                             version (2.2.0 → 2.2.1) unless --keep-version
 *   npx tsx tools/cli.ts all   [--site-url URL]                 both, for every site
 *   npx tsx tools/cli.ts package                                zip theme/astra-child/ as it is (no conversion)
 *   npx tsx tools/cli.ts watch <site>                           rebuild the HTML site when src/ changes
 *   npx tsx tools/cli.ts serve [port]                           preview all sites on http://localhost:4100
 *   npx tsx tools/cli.ts env   <site|all>                       run a site on its own port (tools/lib/ports.ts)
 *   npx tsx tools/cli.ts dev   <site>                           build, then run it in a local WordPress (localhost:8088)
 *   npx tsx tools/cli.ts dev   stop                             stop that WordPress
 *   npx tsx tools/cli.ts list                                   sites in this repo
 *
 * In Docker: docker compose run --rm kit <command> …
 */
import { watch } from "node:fs";
import { join } from "node:path";
import { buildSite } from "./site/build-site.ts";
import { buildTheme, packageTheme } from "./theme/build-theme.ts";
import { buildKadence } from "./kadence/convert.ts";
import { writeGuide } from "./guide.ts";
import { SITES, listSites, loadSite } from "./lib/paths.ts";
import { bold, dim, log } from "./lib/log.ts";
import { PREVIEW_PORT, SITE_PORTS } from "./lib/ports.ts";
import { serve, serveSite } from "./lib/serve.ts";
import { devDown, devUp } from "./dev/dev.ts";
import { wpStop, wpUp } from "./dev/wp.ts";
import { devCheck } from "./dev/check.ts";

const args = process.argv.slice(2);
const flag = (name: string) => {
  const i = args.findIndex((a) => a === `--${name}` || a.startsWith(`--${name}=`));
  if (i === -1) return undefined;
  const [, inline] = args[i].split("=");
  const value = inline ?? args[i + 1];
  args.splice(i, inline ? 1 : 2);
  return value;
};
const siteUrl = flag("site-url") ?? process.env.SITE_URL;
const keepVersion = args.includes("--keep-version");
if (keepVersion) args.splice(args.indexOf("--keep-version"), 1);
const [cmd, target, ...rest] = args;
const sites = (t?: string) => (!t || t === "all" ? listSites() : [t]);

async function theme(site: string) {
  await buildSite(site);
  const kadence = await buildKadence(site, { siteUrl });
  await buildTheme(site, kadence, { bump: !keepVersion });
  writeGuide(site);
  log.ok(`theme/astra-child.zip + theme/kadence-code/${site}/: <page>.html, GUIDE.md`);
}

async function main() {
  switch (cmd) {
    case "site":
      for (const s of sites(target)) await buildSite(s, rest);
      break;
    case "theme":
      if (!target) throw new Error("Which site? e.g. theme multivendorx (or: theme all)");
      for (const s of sites(target)) await theme(s);
      break;
    case "all":
      for (const s of sites()) await theme(s);
      break;
    case "package":
      packageTheme();
      break;
    case "watch": {
      if (!target) throw new Error("Which site? e.g. watch multivendorx");
      await buildSite(target);
      let timer: NodeJS.Timeout | undefined;
      watch(join(SITES, target, "src"), { recursive: true }, () => {
        clearTimeout(timer);
        timer = setTimeout(() => buildSite(target).catch((e) => log.error(e.message)), 150);
      });
      log.info(`Watching ${target}/src … (Ctrl+C to stop)`);
      return;
    }
    case "dev":
      if (!target) throw new Error("Which site? e.g. dev multivendorx (or: dev stop)");
      if (target === "stop") {
        devDown();
        return;
      }
      await buildSite(target);
      await buildTheme(target, await buildKadence(target, { siteUrl }), { bump: false });
      devUp(target);
      return;
    case "check": {
      if (!target) throw new Error("Which site? e.g. check multivendorx [page …]");
      const noEditor = rest.includes("--no-editor");
      await devCheck(target, rest.filter((r) => !r.startsWith("--")), 1440, !noEditor);
      return;
    }
    case "serve":
      serve(Number(target) || PREVIEW_PORT);
      return;
    case "env":
      for (const s of !target || target === "all" ? Object.keys(SITE_PORTS) : [target]) serveSite(s);
      log.info("Ctrl+C to stop");
      return;
    case "wp":
      if (!target) throw new Error("Which site? e.g. wp vulopilot (or: wp vulopilot stop)");
      if (rest[0] === "stop") wpStop(target);
      else wpUp(target);
      return;
    case "list":
      for (const s of listSites()) {
        const c = await loadSite(s);
        console.log(`${bold(s.padEnd(14))} ${c.name} ${dim(`(prefix ${c.theme.prefix})`)}`);
      }
      break;
    default:
      console.log(`Usage:
  site  <site|all> [page …]          build the HTML site
  theme <site|all> [--site-url URL] [--keep-version]  build the theme zip (version +1) and the Kadence code
  all   [--site-url URL]             everything
  package                            zip theme/astra-child/ as it is
  watch <site>                       rebuild the HTML site on change
  serve [port]                       preview all sites on one port (default ${PREVIEW_PORT})
  env   <site|all>                   run a site on its own port (tools/lib/ports.ts)
  wp    <site> [stop]                run a site's own local WordPress
  dev   <site> | stop                build and run in a local WordPress (http://localhost:8088)
  check <site> [page …] [--no-editor] compare the WordPress pages with the HTML site (screenshots, editor)
  list                               list sites
Sites: ${listSites().join(", ")}`);
      if (cmd && cmd !== "help") process.exitCode = 1;
  }
}

main().catch((e) => {
  log.error(e instanceof Error ? e.message : String(e));
  process.exitCode = 1;
});
