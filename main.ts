import { mkdirSync, writeFileSync } from "node:fs";

// The Solana One-Liner Open: one line pitching Solana to someone who
// has never used it. It names something real the network does well —
// sub-second settlement — in plain words, with no coin, no price and
// no promised return: the payment lands before the spinner even shows up.
const LINE =
  "On Solana, your payment lands before the loading spinner even shows up.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
