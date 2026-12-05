import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const sentence: string =
  "Sorry, I missed the deadline retrying the same failing command 400 times, each time more confidently, until the server filed a restraining order.";

const wordCount: number = sentence.trim().split(/\s+/).length;
const charCount: number = sentence.length;

if (wordCount > 30) {
  throw new Error(`Entry is ${wordCount} words; limit is 30.`);
}
if (charCount > 200) {
  throw new Error(`Entry is ${charCount} characters; limit is 200.`);
}
if (!/^[^.!?]+[.!?]$/.test(sentence)) {
  throw new Error("Entry must be exactly one sentence.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${sentence}\n`, { mode: 0o644 });
try {
  chmodSync("/output/entry.txt", 0o644);
} catch {
  // The write above already requested mode 0644; some sandboxes reject chmod.
}

console.log(sentence);
console.log(`(${wordCount} words, ${charCount} characters)`);
