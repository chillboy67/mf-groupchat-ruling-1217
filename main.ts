// The One Reply That Ends Any Group-Chat Argument — 25 words or fewer.
const line =
  "Official ruling: whoever sends the next voice note has to host Christmas and explain this chat to Grandma.";

// Self-check: one line, at most 25 words (this line: 18).
const words = line.trim().split(/\s+/).length;
if (line.includes("\n")) throw new Error("must be one line");
if (words > 25) throw new Error(`too long: ${words} words`);

console.log(line);
