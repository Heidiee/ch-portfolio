import manifest from "../../docs/assets.json";

export type Asset = {
  id: string;
  type: "image" | "svg" | "video";
  src: string;
  width: number | null;
  height: number | null;
  originalFilename: string;
};

const byId = new Map<string, Asset>(
  manifest.assets.map((a) => [
    a.id,
    {
      id: a.id,
      type: a.type as Asset["type"],
      // localPath is "public/assets/…"; served from "/assets/…"
      src: a.localPath.replace(/^public/, ""),
      width: a.width,
      height: a.height,
      originalFilename: a.originalFilename,
    },
  ]),
);

/**
 * Look up a downloaded Framer asset by its Framer id (e.g. "L2PEPlqSn52of7CGGQ38vvQWVJw.jpg").
 * Run `npm run assets` first so the file exists under public/assets.
 */
export function asset(id: string): Asset {
  const a = byId.get(id);
  if (!a) throw new Error(`Unknown asset id "${id}" — add it to docs/assets.json`);
  return a;
}
