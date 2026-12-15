import { mkdirSync, writeFileSync } from "node:fs";

// One line of real pain about deploying on a Friday.
const entry: string =
  "Deploying Friday is just scheduling your weekend with the incident channel.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
