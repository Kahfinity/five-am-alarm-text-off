import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

const ALARM_TEXT =
  "It is 5:00 A.M., and I am pleased to report the person who set me last night has fled the scene.";

function validateLine(text: string): string {
  const trimmed = text.trim();
  if (trimmed.length === 0) {
    throw new Error("Alarm text must not be empty.");
  }
  if (/[\r\n]/.test(trimmed)) {
    throw new Error("Alarm text must be a single line.");
  }
  const charCount = [...trimmed].length;
  if (charCount < 1 || charCount > 140) {
    throw new Error(`Alarm text must be 1-140 characters, got ${charCount}.`);
  }
  if (!trimmed.endsWith(".")) {
    throw new Error("Alarm text must end with a period.");
  }
  return trimmed;
}

const finalLine = validateLine(ALARM_TEXT);
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, finalLine, { encoding: "utf8" });
