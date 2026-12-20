// Revision after length check: 197/200, kept.
// Entry: excuse for forgetting a birthday, cap 200.
// DS generated seven candidates and self-ranked them;
// the trunk-gift loop won over calendar and candle.
// Specific disaster texture: gift bought, in trunk
// since March, card left on the counter at home.
// The drive-past loop is a believable human failure
// chain, each step causing the next forget.
// "Short block" is the deadpan end reversal, two
// words that reframe the whole excuse as geometry.
// It uses nearly the full 200 cap, as past long
// specific winners do, without padding a word.
// Character count is guarded in code under the cap.
// Output goes to /output/entry.txt with a newline.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "I didn't forget—your gift has been in my trunk since March because every time I drive past your street I remember the card is on the counter, and by the time I loop the block I forget. Short block.";
const CAP = 200;
if ([...text].length > CAP) {
  throw new Error(`entry too long: ${[...text].length}/${CAP}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${[...text].length}/${CAP}`);
console.log(text);
