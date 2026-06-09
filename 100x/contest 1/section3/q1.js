const fs = require("fs");

const content = fs.readFileSync("users.json","utf-8");

const users = JSON.parse(content);

const emails = users.map(user => user.email);
console.log(emails);
const email = emails.join("\n");

fs.writeFileSync("emails.txt",email);