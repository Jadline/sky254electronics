// Builds the site and deploys it to Cloudflare Workers: `npm run deploy:cf`.
//
// 1. Builds with OpenNext (reads .env.local, so it must hold the production values).
// 2. Copies the prerendered pages into the static assets (see open-next.config.ts). Without them,
//    Cache Components pages can't render on Cloudflare and every page fails, so never skip this.
// 3. Uploads the Worker. OPEN_NEXT_DEPLOY stops wrangler from handing over to
//    `opennextjs-cloudflare deploy`, which hangs on Windows at its D1 step.
import { execSync } from "node:child_process";
import fs from "node:fs";

const run = (command, env = {}) => execSync(command, { stdio: "inherit", env: { ...process.env, ...env } });

run("npx opennextjs-cloudflare build");

const target = ".open-next/assets/cdn-cgi/_next_cache";
fs.rmSync(target, { recursive: true, force: true });
fs.cpSync(".open-next/cache", target, { recursive: true });
console.log(`Copied the prerendered pages to ${target}`);

run("npx wrangler deploy", { OPEN_NEXT_DEPLOY: "true" });
