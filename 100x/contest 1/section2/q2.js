const input = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" }
];

const output = {};

for (const el of input)
{
    output[el.id] = el.name;
}
console.log(output);