const input = [
  { id: 1, category: "electronics", price: 100 },
  { id: 2, category: "clothes", price: 50 },
  { id: 3, category: "electronics", price: 200 }
];

const output = {};


for (const k of input)
{
    if (output[k.category])
    {
        output[k.category] += k.price;
    }
    else
    {
        output[k.category] = k.price;
    }
}
console.log(output);