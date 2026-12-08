import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "You clicked the checkbox too fast. Humans hesitate. Try again, slower, like you mean it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");

// The checkbox has notes. You were too fast.
