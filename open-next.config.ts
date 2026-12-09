// OpenNext adapter config for deploying to Cloudflare Workers.
// Every page is prerendered at build time, so the cache is served straight from the static
// assets: no R2 bucket or KV namespace to create.
import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

export default defineCloudflareConfig({
	incrementalCache: staticAssetsIncrementalCache,
	enableCacheInterception: true,
});
