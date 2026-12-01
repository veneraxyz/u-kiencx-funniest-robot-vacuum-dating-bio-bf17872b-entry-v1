import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const bio =
  "Will literally eat off your floor. Crumb-fed great sucker, dust-bunny hunter, dock by midnight — clingy: I get stuck under your couch because I can't leave.";

writeFileSync(join(outputDir, "entry.txt"), bio, "utf8");
