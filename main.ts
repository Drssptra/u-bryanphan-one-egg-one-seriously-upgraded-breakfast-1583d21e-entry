import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry = "One quick breakfast egg, fried in sizzling chili crisp till the white frills into crunchy lace around a molten yolk, spooned with garlicky fiery oil: salty heat in every bite.";

function writeEntry(path: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, entry, { encoding: "utf8", mode: 0o644 });
}

try {
  writeEntry("/output/entry.txt");
} catch {
  writeEntry("./entry.txt");
}

console.log(entry);
