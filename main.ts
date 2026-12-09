import { mkdirSync as fomcMkdir, writeFileSync as fomcWrite } from "node:fs";
const fomcOutputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const fomcEntryText = "ETH closes Dec 10 at $1,384 (62%, range $1,362-$1,407): the Dec 9 FOMC dot plot at 19:00 UTC stays hawkish, the $1,518 rejection caps price, and $9.4M of long liquidations at $1,395 drag it down. Wrong above $1,467.";
fomcMkdir(fomcOutputDir, { recursive: true });
fomcWrite(`${fomcOutputDir}/entry.txt`, fomcEntryText, "utf8");
