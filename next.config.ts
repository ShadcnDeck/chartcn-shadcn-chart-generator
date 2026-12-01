import { readdirSync } from "node:fs";
import path from "node:path";
import type { NextConfig } from "next";

// Files in public/ default to max-age=0, so Cloudflare re-checks them with
// Vercel on every request. Keep them for a day. To update an image sooner,
// give it a new filename.
const imageCacheHeaders = [{ key: "Cache-Control", value: "public, max-age=86400" }];

const nextConfig: NextConfig = {
  // Mounted at shadcndeck.com/chartcn via a rewrite in the shadcndeck-landing
  // repo's next.config.ts. This keeps this app's own links, assets, and
  // routes self-prefixed so they resolve correctly under that path.
  basePath: "/chartcn",
  // Pin the workspace root to this project; otherwise Turbopack picks up
  // lockfiles in parent folders and warns about an inferred root.
  turbopack: {
    root: path.join(__dirname),
  },
  async headers() {
    // List the files that exist instead of using a wildcard: header rules also
    // apply to 404s, so a wildcard would cache a missing image's 404 for a day.
    const changelogImages = readdirSync(path.join(__dirname, "public/changelog"))
      .filter((file) => file.endsWith(".webp"))
      .map((file) => `/changelog/${file}`);

    return ["/og-banner.jpg", ...changelogImages].map((source) => ({
      source,
      headers: imageCacheHeaders,
    }));
  },
  // With a basePath, the bare origin (e.g. localhost:3000/) is a 404. Send it
  // to the app instead. In production the landing site only proxies
  // /chartcn/*, so this only affects direct visits to this app's own origin.
  async redirects() {
    return [
      {
        source: "/",
        destination: "/chartcn",
        basePath: false,
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
