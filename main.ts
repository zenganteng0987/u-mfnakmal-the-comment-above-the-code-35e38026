import { mkdirSync, writeFileSync } from "node:fs";

// The Comment Above the Code — one line, at most 200 characters.
// A developer's comment above fragile production code, funny because it is true.
const entry =
  "// Changing one line broke payroll in 2019. The fix was to never touch it again.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
