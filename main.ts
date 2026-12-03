// One Line Only: The Late-for-Work Excuse — writes one excuse line to /output/entry.txt.
// No dependencies; plain Node. Run with: node main.ts
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Sorry I'm late — my GPS rerouted me through a parade, a wedding, and one confident goose, and I took the goose's lane.";

if (EXCUSE.trim().length === 0 || EXCUSE.length > 120 || EXCUSE.includes("\n")) {
  console.error("entry must be 1 non-blank line of 1-120 characters");
  process.exit(1);
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
const file = join(dir, "entry.txt");
writeFileSync(file, EXCUSE, "utf8");
chmodSync(file, 0o644);
