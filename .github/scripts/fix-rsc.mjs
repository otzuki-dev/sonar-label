import fs from "node:fs";
import path from "node:path";

const OUT = path.resolve("out");
let copied = 0;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
      continue;
    }
    if (entry.name !== "__PAGE__.txt") continue;
    const parts = path.relative(OUT, full).split(path.sep);
    const start = parts.findIndex((part) => part.startsWith("__next."));
    if (start === -1) continue;
    const parent = path.join(OUT, ...parts.slice(0, start));
    const target = path.join(parent, parts.slice(start).join("."));
    if (target === full) continue;
    fs.copyFileSync(full, target);
    copied++;
  }
}

walk(OUT);
console.log(`fix-rsc: copied ${copied} RSC payloads`);
