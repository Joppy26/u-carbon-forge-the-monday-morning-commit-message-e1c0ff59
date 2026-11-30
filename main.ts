import { mkdirSync, writeFileSync } from "node:fs";

const line = "fix: prod broke Monday morning when the weekend cron job renamed uploads to uploads-final-v2 and every image 404ed.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
