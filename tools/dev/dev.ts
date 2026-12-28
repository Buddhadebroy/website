/**
 * Local WordPress with a site's theme and pages (npm run env:dev <site>):
 *   1. builds the HTML site, the Kadence code and the theme (same version, no bump)
 *   2. starts WordPress + MariaDB in Docker (tools/dev/docker-compose.yml) on http://localhost:8088
 *   3. installs Astra, Kadence Blocks, the child theme, every page, and the header/menu/footer
 * Run it again after changes: pages are updated in place.
 */
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { KIT } from "../lib/paths.ts";
import { log } from "../lib/log.ts";

/**
 * Per-checkout settings, in tools/dev/.env (not committed): KEY=value lines such as DEV_PORT and
 * COMPOSE_PROJECT_NAME. A second clone of this repo sets its own there, so its WordPress, database and volumes never
 * share the first clone's `website-dev` project. Docker Compose reads the same file; a real environment variable wins.
 */
const localEnv = join(KIT, "dev", ".env");
if (existsSync(localEnv)) {
  for (const line of readFileSync(localEnv, "utf8").split("\n")) {
    const m = /^\s*([A-Z_][A-Z0-9_]*)\s*=\s*(.*?)\s*$/.exec(line);
    if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2];
  }
}

export const DEV_PORT = Number(process.env.DEV_PORT) || 8088;
export const DEV_URL = `http://localhost:${DEV_PORT}`;

/**
 * Id of the local page at a manifest slug. A nested slug ("features/security", a child page) is found by its address,
 * so a page of the same name under another parent is never taken for it. So is a product ("product/moowoodle-pro").
 */
export async function devPageId(slug: string): Promise<number | undefined> {
  if (slug.includes("/")) {
    const html = await (await fetch(`${DEV_URL}/${slug}/`)).text();
    const m = /\b(?:page-id|postid)-(\d+)\b/.exec(html);
    return m ? Number(m[1]) : undefined;
  }
  return ((await (await fetch(`${DEV_URL}/wp-json/wp/v2/pages?slug=${encodeURIComponent(slug)}&_fields=id`)).json()) as { id: number }[])[0]?.id;
}
const compose = ["compose", "-f", join(KIT, "dev", "docker-compose.yml")];

function docker(args: string[]) {
  const r = spawnSync("docker", [...compose, ...args], { stdio: "inherit", env: { ...process.env, DEV_PORT: String(DEV_PORT) } });
  if (r.status !== 0) throw new Error(`docker ${args.join(" ")} failed`);
}

export function devUp(site: string) {
  log.step(`WordPress · ${DEV_URL}`);
  docker(["up", "-d", "db", "wordpress"]);
  docker(["run", "--rm", "-T", "cli", site, DEV_URL]);
  log.ok(`${DEV_URL}  (admin / admin, ${DEV_URL}/wp-admin)`);
}

export function devDown() {
  docker(["down"]);
}
