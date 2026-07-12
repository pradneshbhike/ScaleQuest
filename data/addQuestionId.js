const fs = require("fs");

const filename = "questions.js";

// Read file
let text = fs.readFileSync(filename, "utf8");

// Remove any existing questionId lines (safe to run multiple times)
text = text.replace(/^\s*questionId:\s*\d+,\s*$/gm, "");

// Add questionId immediately after every id
text = text.replace(
    /^(\s*)id:\s*(\d+),$/gm,
    '$1id: $2,\n$1questionId: $2,'
);

// Write new file
fs.writeFileSync("questions_with_questionId.js", text);

console.log("✅ Created questions_with_questionId.js");
