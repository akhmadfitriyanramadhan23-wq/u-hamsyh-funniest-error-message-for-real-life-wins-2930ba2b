// Funniest Error Message for Real Life Wins
// Emits a single-sentence, deadpan system error for the
// everyday human problem of snoozing the morning alarm
// eleven times: the clock gives up, Monday is postponed,
// and the boss gets told automatically. The joke lands on
// the final clause, where the flat error code and the
// bureaucratic consequence meet the relatable snooze habit.
// Uses only the Node.js standard library: fs for the
// directory and file write, path for the output location.
//
// Run with: node main.ts
// Output: /output/entry.txt (one sentence + trailing newline)
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "ERR_ALARM_409: You snoozed your 6:30 AM alarm eleven times, so the clock has filed for overtime, Monday is postponed, and your boss was notified automatically.";

mkdirSync("/output", { recursive: true });
writeFileSync(join("/output", "entry.txt"), entry + "\n", "utf8");
