import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// v3: scored v2 — strong throughout, but the close returned to the desk (small →
// medium → small). v3 lifts the scale arc: the desk light joins the streetlights
// from line 2, so the text ends larger than it began, on one lingering image.
const TEXT = `Thank you for staying with this one.
Outside, the streetlights are coming on one by one,
and somewhere a kettle is clicking itself off.
You have read so many beginnings today —
each one hoping to be the one you remember.
This is mine: a few lines, still warm from the hands that made them.
When you close this page, one more light joins the street outside.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
