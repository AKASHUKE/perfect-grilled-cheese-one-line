import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const title = "One-Line Recipe for the Perfect Grilled Cheese Sandwich";
const limit = 200;
const expectedChars = 188;
const expectedWords = 36;
const craftNote = "Mayo-not-butter crust is the hook; American for melt plus sharp cheddar for flavour, low 4 minutes a side under a lid, and a 1-minute rest so it pulls instead of pouring.";

// One-Line Recipe for the Perfect Grilled Cheese Sandwich — one line, limit 200 characters.
// Mayo-not-butter crust is the hook; American for melt plus sharp cheddar for flavour, low 4 minutes a side under a lid, and a 1-minute rest so it pulls instead of pouring.
const line = "Spread mayo, not butter, on thick white bread, stack American and sharp cheddar to the edges, griddle on low 4 minutes a side under a lid, and rest 1 minute so the cheese pulls, not pours.";
if (line.length > limit) throw new Error(title + " line too long: " + line.length + "/" + limit);
if (line.length !== expectedChars) throw new Error("expected exactly " + expectedChars + " chars, got " + line.length);
if (line.split(" ").length !== expectedWords || !line.includes("pulls, not pours") || craftNote.length === 0) throw new Error("word count or closing beat drifted");
if (line.trim() !== line || line.length === 0) throw new Error("line must be non-empty and unpadded");
if (line.includes("\n")) throw new Error("must be one line");
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), line + "\n");
console.log(line);
console.log(`(${line.length} chars)`);
