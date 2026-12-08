// Downloads every asset listed in docs/assets.json into its localPath.
// Usage: node scripts/download-assets.mjs   (Node 18+, no deps)
import { readFile, mkdir, writeFile, access } from "node:fs/promises";
import { dirname } from "node:path";

const { assets } = JSON.parse(await readFile(new URL("../docs/assets.json", import.meta.url)));
let ok = 0, skipped = 0, failed = [];
for (const a of assets) {
  const out = new URL(`../${a.localPath}`, import.meta.url);
  try { await access(out); skipped++; continue; } catch {}
  try {
    const res = await fetch(a.url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    await mkdir(dirname(out.pathname), { recursive: true });
    await writeFile(out, Buffer.from(await res.arrayBuffer()));
    ok++; console.log("✓", a.localPath);
  } catch (e) { failed.push(`${a.url} → ${e.message}`); }
}
console.log(`\n${ok} downloaded, ${skipped} already present, ${failed.length} failed`);
if (failed.length) console.log(failed.join("\n"));
