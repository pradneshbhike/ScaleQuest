const fs = require("fs");
const vm = require("vm");

const filename = "questions.js";

// Read the original file
const text = fs.readFileSync(filename, "utf8");

// Evaluate it to get the questions array
const sandbox = {};
vm.createContext(sandbox);
vm.runInContext(text + "\nthis.questions = questions;", sandbox);

const questions = sandbox.questions;

let nextId = Math.max(...questions.map(q => q.id)) + 1;

const expanded = [];

for (const q of questions) {

    // Keep original question
    expanded.push({ ...q });

    // Generate img2000.png ... img9000.png
    for (let level = 2; level <= 9; level++) {

        expanded.push({

            id: nextId++,

            questionId: q.questionId,

            power: q.power,

            cost: q.cost + (level - 1),

            image: q.image.replace(
                "img1000.png",
                `img${level}000.png`
            )

        });

    }
}

// Convert back to JS format
let output = "const questions = [\n\n";

expanded.forEach((q, index) => {

    output +=
`    {
        id: ${q.id},
        questionId: ${q.questionId},
        power: ${q.power},
        cost: ${q.cost},
        image: "${q.image}"
    }`;

    if(index != expanded.length - 1)
        output += ",";

    output += "\n\n";
});

output += "];\n";

fs.writeFileSync("questions_expanded.js", output);

console.log(`✅ Created questions_expanded.js`);
console.log(`Original questions : ${questions.length}`);
console.log(`Expanded questions : ${expanded.length}`);
