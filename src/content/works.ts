// "Works" CMS collection (22 artworks) exported from Framer — content/cms/works.json.
// Not shown on any live page yet (only the draft /old-home used it).
import data from "../../content/cms/works.json";

export type Work = (typeof data.items)[number];
export const works: Work[] = data.items;
export const getWork = (slug: string) => works.find((w) => w.slug === slug);
