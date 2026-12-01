import { mkdirSync, writeFileSync } from "node:fs";

const PLACARD: string =
  "Television remote control, moulded black plastic, 2026: aimed at the receiver from the sofa, it was used daily by a household that pressed only five of its forty-seven buttons, changed its two AA batteries twice a year, and blamed it when the picture failed.";

// Guard: placard must be exactly one sentence, 1–280 chars, else refuse to write.
const sentenceCount = (PLACARD.match(/[.?!](\s|$)/g) ?? []).length;
if (sentenceCount !== 1) {
  throw new Error(`Placard must be exactly 1 sentence, got ${sentenceCount}`);
}
if (PLACARD.length < 1 || PLACARD.length > 280) {
  throw new Error(`Placard length must be 1–280 chars, got ${PLACARD.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PLACARD, "utf8");
