// The Microwave's Best Excuse (make.fun): one line, the funniest excuse
// a microwave gives when it stops heating food but keeps spinning, at
// most 280 characters.
// The sealed gate reads /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I'm not broken, I'm protesting: three years of 3 a.m. noodles and reheated pizza crusts, and not once a 'thank you'. The spinning is my picket line. Solidarity forever.";

// Write the line verbatim so every run is byte-identical; negotiations
// with the fridge, acting as mediator, are ongoing.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);
