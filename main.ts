import { mkdirSync, writeFileSync } from "node:fs";

// One-sentence error message for the most universal everyday human problem:
// the snooze button. Rule (alarm at 6:00 AM) -> literal violation (snoozed
// nine times) -> flat consequence (it filed for overtime and refuses to
// come in tomorrow). Deterministic: the same sentence on every run.
const entry =
  "Error 0xSNOOZE_LOOP: your 6:00 AM alarm was snoozed nine times, has filed for overtime, and will not be coming in tomorrow.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
