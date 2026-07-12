const fs = require("fs");

const filename = "questions.js";

const costMap = {
    0:3,1:3,2:3,3:2,4:2,5:2,6:1,7:1,8:1,9:1,
    10:4,11:4,12:4,13:3,14:3,15:3,16:2,17:2,18:2,19:2,
    20:5,21:5,22:5,23:4,24:4,25:4,26:3,27:3,28:3,29:3,
    30:6,31:6,32:6,33:5,34:5,35:5,36:4,37:4,38:4,39:4,
    40:7,41:7,42:7,43:6,44:6,45:6,46:5,47:5,48:5,49:5,
    50:8,51:8,52:8,53:7,54:7,55:7,56:6,57:6,58:6,59:6,
    60:9,61:9,62:9,63:8,64:8,65:8,66:7,67:7,68:7,69:7,
    70:10,71:10,72:10,73:9,74:9,75:9,76:8,77:8,78:8,79:8,
    80:11,81:11,82:11,83:10,84:10,85:10,86:9,87:9,88:9,89:9,
    90:12,91:12,92:12,93:11,94:11,95:11,96:10,97:10,98:10,99:10,
    100:13
};

let text = fs.readFileSync(filename, "utf8");

// Remove existing cost fields (safe to run multiple times)
text = text.replace(/^\s*cost:\s*\d+,\s*$/gm, "");

// Insert cost after power
text = text.replace(
    /^(\s*)power:\s*(\d+),$/gm,
    (match, indent, power) => {
        return `${indent}power: ${power},\n${indent}cost: ${costMap[power]},`;
    }
);

fs.writeFileSync("questions_with_cost.js", text);

console.log("✅ Created questions_with_cost.js");
