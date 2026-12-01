import { mkdirSync, writeFileSync } from "node:fs";

const PLACARD: string =
  "Television remote control, moulded black plastic, 2026: aimed at the receiver from the sofa, it was used daily by a household that pressed only five of its forty-seven buttons, changed its two AA batteries twice a year, and blamed it when the picture failed.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PLACARD, "utf8");
