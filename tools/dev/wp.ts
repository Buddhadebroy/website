/**
 * One local WordPress per website, each with its own port, database and files (npm run wp:<site>).
 * The first start installs it and creates the site's pages from theme/kadence-code/<site>/ (setup.sh). Later starts only
 * start it: pages edited in wp-admin are kept.
 */
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { DIST, KIT } from "../lib/paths.ts";
import { WP_PROJECTS, wpPort } from "../lib/ports.ts";
import { log } from "../lib/log.ts";

function runner(site: string) {
  const port = wpPort(site);
  if (!port) throw new Error(`No port for "${site}" (tools/lib/ports.ts)`);
  const project = WP_PROJECTS[site] ?? `website-wp-${site}`;
  const base = ["compose", "-p", project, "-f", join(KIT, "dev", "docker-compose.yml")];
  const env = { ...process.env, DEV_PORT: String(port) };
  const docker = (args: string[]) => {
    if (spawnSync("docker", [...base, ...args], { stdio: "inherit", env }).status !== 0) throw new Error(`docker ${args.join(" ")} failed`);
  };
  /** A WP-CLI command's output, or undefined when it fails. */
  const wp = (...args: string[]) => {
    const r = spawnSync("docker", [...base, "run", "--rm", "-T", "--entrypoint", "wp", "cli", ...args], { env, encoding: "utf8" });
    return r.status === 0 ? r.stdout.trim() : undefined;
  };
  return { url: `http://localhost:${port}`, docker, wp };
}

export function wpUp(site: string) {
  const { url, docker, wp } = runner(site);
  log.step(`${site} WordPress · ${url}`);
  docker(["up", "-d", "db", "wordpress"]);
  // The database takes a moment after a start; without this an existing WordPress would look like a missing one.
  let ready = false;
  for (let i = 0; i < 30 && !ready; i++) {
    ready = wp("db", "query", "SELECT 1") !== undefined;
    if (!ready) spawnSync("sleep", ["2"]);
  }
  if (!ready) throw new Error("the database did not start");
  const home = wp("option", "get", "home");
  if (!home) {
    if (!existsSync(join(DIST, site, `${site}-import.json.gz`))) throw new Error(`"${site}" has no WordPress pages yet (theme/kadence-code/${site}/)`);
    docker(["run", "--rm", "-T", "cli", site, url]);
  } else if (home !== url) {
    if (wp("search-replace", home, url, "--all-tables-with-prefix", "--skip-columns=guid") === undefined) throw new Error(`could not change the address from ${home}`);
    log.info(`address changed from ${home}`);
  }
  log.ok(`${url}/wp-admin/  (admin / admin)`);
}

export function wpStop(site: string) {
  runner(site).docker(["stop"]);
}
