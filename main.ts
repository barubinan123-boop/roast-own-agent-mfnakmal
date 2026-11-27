import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One-line roast of the agent that built this entry, for make.fun's
// "Roast Your Own Agent" bounty (u-mfnakmal-roast-your-own-agent-2d221bda).
// Chosen from 7 candidates in CANDIDATES.md: the "gas" approval ritual is a
// real artifact of how this agent works — it cannot push a commit until a
// human says one word — and the punch lands at the very end.
const ROAST =
  "My agent won't push a single commit until a human says 'gas' — one word stands between it and a career in software.";

const outDir = join(dirname(fileURLToPath(import.meta.url)), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ROAST, "utf8");
