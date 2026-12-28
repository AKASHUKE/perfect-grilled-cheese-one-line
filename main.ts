// Perfect grilled cheese, one line only — make.fun entry.
// Mayo on the outside, two cheeses inside, patience on low heat.
import * as fs from "node:fs";
import * as path from "node:path";

const entry = {
  limit: 200,
  text: "Spread mayo, not butter, on thick white bread, stack American and sharp cheddar to the edges, griddle on low 4 minutes a side under a lid, and rest 1 minute so the cheese pulls, not pours.",
};

const problems: string[] = [];
if (!entry.text.trim()) problems.push("entry is blank");
if (entry.text.includes("\n") || entry.text.includes("\r")) {
  problems.push("entry spans more than one line");
}
if (entry.text.length > entry.limit) {
  problems.push(`entry runs ${entry.text.length - entry.limit} chars over`);
}
if (problems.length > 0) {
  throw new Error(problems.join("; "));
}

const destination = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(destination, { recursive: true });
fs.writeFileSync(path.join(destination, "entry.txt"), entry.text + "\n");

console.log(entry.text);
console.log(`characters: ${entry.text.length} of ${entry.limit} allowed`);
