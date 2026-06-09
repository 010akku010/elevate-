const input = { a: 0, b: null, c: "hello", d: undefined, e: 5 };
const output = {};


for(key in input)
{
    if(input[key] != 0 && input[key] != null && input[key] != undefined)
    {
        output[key] = input[key];
    }
}

console.log(output);