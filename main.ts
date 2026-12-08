// One Packet, One Genius Upgrade — make.fun entry (program/v1).
//
// Writes one vivid sentence (at most 180 characters) naming the single
// best real-world upgrade that turns a packet of instant noodles into a
// restaurant-grade bowl, to /output/entry.txt.
//
// The upgrade: mount the broth. Take the pot off the heat and whisk a
// cold knob of butter through the hot broth until it emulsifies into silk
// — the classic restaurant technique of monter au beurre, applied to a
// 30-cent packet of noodles. No egg, no cheese, no chili oil: one knob of
// cold butter, and the thin salty broth turns glossy, nutty and clinging.
import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Lift the pot off the heat and whisk a cold knob of butter into the broth until it turns to silk, lacquering each noodle in a glossy, nutty coat that smells of a bistro kitchen.";

const MAX_CHARS = 180;

if ([...SENTENCE].length > MAX_CHARS) {
  throw new Error(
    `sentence is ${[...SENTENCE].length} chars, over the ${MAX_CHARS} limit`,
  );
}
if (SENTENCE.trim().length === 0) {
  throw new Error("sentence must not be blank");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
