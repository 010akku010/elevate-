const fs = require("fs");

const content = fs.readFileSync("marks.json","utf-8");

const users = JSON.parse(content);

const m = users.map(user => user.marks);


const highest = Math.max(...m);
const lowest = Math.min(...m);
let s = 0
for (const el of m)
{
    s+=el;
}
const average = s/m.length;

const report = "Highest: "+highest+"\nLowest: "+lowest+"\nAverage:"+average;
fs.writeFileSync("report.txt",report);


