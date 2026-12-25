import fs from "fs";
const name = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + name, "utf8");
const result = text.replace(/[^\n]+/g, line => [...line].reverse().join(""));
fs.writeFileSync("/output/" + name.replace(".in", ".out"), result.replace(/([^\n])$/, "$1\n"));
