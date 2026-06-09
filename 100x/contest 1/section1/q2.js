const input = [10, 25, 8, 99, 67];
const n = input.length;
for(let i = 0; i < n; i++)
{
    for(let j = 0; j < n - i -1; j++)
    {
        if(input[j] < input[j+1])
        {
            let t = input[j];
            input[j] = input[j+1];
            input[j+1] = t;
        }
    }
}
console.log(input[1]);