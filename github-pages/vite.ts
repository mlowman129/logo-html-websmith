// Build settings for the free GitHub Pages copy of the site.
//
// Everything here is switched off unless GITHUB_PAGES_BASE is set, which only the
// workflow in .github/workflows/deploy-pages.yml does. Lovable's own builds,
// the Lovable editor preview and `npm run dev` behave exactly as before.
//
// What it changes for the Pages build:
//   - serves the site under the repository path (e.g. /logo-html-websmith/)
//   - prerenders every page to plain HTML, since GitHub Pages has no server
//   - copies images uploaded in Lovable (src/assets/*.asset.json) into the build,
//     because on Lovable they are served from Lovable's own /__l5e/ storage
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import type { Plugin } from "vite";

type LovableAsset = {
  asset_id: string;
  url: string;
  original_filename: string;
};

// Where the published Lovable site lives; used to download uploaded images at build time.
const LOVABLE_SITE = process.env["LOVABLE_SITE_URL"] ?? "https://logo-html-websmith.lovable.app";
// Local copies, used first when present (github-pages/assets/<asset_id>/<filename>).
const LOCAL_ASSET_DIR = path.resolve(import.meta.dirname, "assets");

function normalizeBase(base: string): string {
  let b = base.trim();
  if (!b.startsWith("/")) b = `/${b}`;
  if (!b.endsWith("/")) b = `${b}/`;
  return b;
}

async function loadAssetBytes(asset: LovableAsset): Promise<Uint8Array> {
  const local = path.join(LOCAL_ASSET_DIR, asset.asset_id, asset.original_filename);
  if (existsSync(local)) return readFileSync(local);

  const remote = new URL(asset.url, LOVABLE_SITE).toString();
  const res = await fetch(remote);
  if (!res.ok) {
    throw new Error(
      `GitHub Pages build: could not download ${asset.original_filename} from ${remote} ` +
        `(HTTP ${res.status}). Save a copy at ${path.relative(process.cwd(), local)} instead.`,
    );
  }
  return new Uint8Array(await res.arrayBuffer());
}

function lovableAssetsForPages(base: string): Plugin {
  const assets = new Map<string, LovableAsset>();
  return {
    name: "github-pages-lovable-assets",
    enforce: "pre",
    load(id) {
      const file = id.split("?")[0] ?? id;
      if (!file.endsWith(".asset.json")) return null;
      const asset = JSON.parse(readFileSync(file, "utf8")) as LovableAsset;
      assets.set(asset.asset_id, asset);
      const fileName = `lovable-assets/${asset.asset_id}/${asset.original_filename}`;
      // Still JSON: Vite's own JSON plugin turns it into a module afterwards.
      return JSON.stringify({ ...asset, url: `${base}${fileName}` });
    },
    async generateBundle() {
      if (this.environment && this.environment.name !== "client") return;
      for (const asset of assets.values()) {
        this.emitFile({
          type: "asset",
          fileName: `lovable-assets/${asset.asset_id}/${asset.original_filename}`,
          source: await loadAssetBytes(asset),
        });
      }
    },
  };
}

export function githubPagesOptions() {
  const raw = process.env["GITHUB_PAGES_BASE"];
  if (!raw) return {};
  const base = normalizeBase(raw);
  return {
    // GitHub Pages only serves files, so skip the Cloudflare server bundle.
    nitro: false as const,
    tanstackStart: {
      server: { entry: "server" },
      prerender: { enabled: true, crawlLinks: true, failOnError: true },
      pages: [{ path: "/" }],
    },
    vite: { base },
    plugins: [lovableAssetsForPages(base)],
  };
}
