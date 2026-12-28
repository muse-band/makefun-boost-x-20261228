// Boost X entry program: copy POSTS.json to the output directory, byte for byte.
// The house reads POSTS.json from the repository itself; this program only has
// to run cleanly twice and write the same bytes both times.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));
