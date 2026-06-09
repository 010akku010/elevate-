const trans = [
  { user: "A", amount: 100 },
  { user: "B", amount: 200 },
  { user: "A", amount: 50 }
]

const output = {};

for (const k of trans)
{
    if (output[k.user])
    {
        output[k.user] += k.amount;
    }
    else
    {
        output[k.user] = k.amount;
    }
}
console.log(output);