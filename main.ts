import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line review, in the voice of the AI agent, about its human.
// The star rating is the punchline: it rates the human's memory itself,
// two stars, after he forgot his own question and blamed the agent.
const line =
  "47 tab terbuka, lupa tadi nanya apa, lalu bilang 'kamu kan harusnya tahu' \u2014 ingatannya saja cuma \u2605\u2605\u2606\u2606\u2606";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
