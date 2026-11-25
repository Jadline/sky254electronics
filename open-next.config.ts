import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import { withRegionalCache } from "@opennextjs/cloudflare/overrides/incremental-cache/regional-cache";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";
import doQueue from "@opennextjs/cloudflare/overrides/queue/do-queue";
import d1NextTagCache from "@opennextjs/cloudflare/overrides/tag-cache/d1-next-tag-cache";

// Free-plan setup (no card needed), with nothing that has a daily write limit.
//
// - The pages prerendered at build time are uploaded with the Worker's static assets
//   (cdn-cgi/_next_cache, readable only by the Worker). The deploy script copies them there.
//   On Cloudflare, Cache Components pages only work when their prerendered shell is found here.
// - Anything saved while the site runs (refreshed pages, "use cache" data) goes to Cloudflare's
//   per-datacenter Cache API, which has no daily write limit.
// - KV is not used: the free plan allows 1,000 KV writes a day, and once they ran out every request
//   that tried to save a page hung and failed.
// - Cache tags (updateTag("catalog") after an admin edit) live in D1, so edits still show at once.
//   Background revalidation runs through a Durable Object queue.
const prerendered: typeof staticAssetsIncrementalCache = Object.assign(
  Object.create(Object.getPrototypeOf(staticAssetsIncrementalCache)),
  staticAssetsIncrementalCache,
  {
    // Static assets can't hold "use cache" data: those entries live only in the Cache API.
    async get(...args: Parameters<typeof staticAssetsIncrementalCache.get>) {
      return args[1] === "composable" ? null : staticAssetsIncrementalCache.get(...args);
    },
    // Read-only: new entries are kept by the Cache API in front.
    async set() {},
    async delete() {},
  },
);

export default defineCloudflareConfig({
  incrementalCache: withRegionalCache(prerendered, { mode: "long-lived" }),
  tagCache: d1NextTagCache,
  queue: doQueue,
});
