// One honest line from a wallet the day after payday: the AirPods were
// yesterday's idea; today's train fare is where the money ran out.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "You bought $180 AirPods yesterday; today I can't cover $2.90 train fare, so walking is 'cardio.'";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
