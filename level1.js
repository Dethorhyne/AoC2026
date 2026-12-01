const { GetInput } = require('./helpers');

let inputs = GetInput("input1.txt", data => {
    return data.replace(/\r/g, '').split('\n');
});

let Map = {};

inputs.forEach(input => {
    const valStr = input.toString();
    if(!Map[valStr])
        Map[valStr] = 0;
    
    Map[valStr]++;
});

const Top3 = Object.entries(Map).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([key]) => parseInt(key));
const Bottom3 = Object.entries(Map).sort((a, b) => a[1] - b[1]).slice(0, 3).map(([key]) => parseInt(key));

const ProductP1 = Top3.reduce((acc, val) => acc * val, 1);
const ProductP2 = Bottom3.reduce((acc, val) => acc * val, 1);

console.log(`P1 Product: {${ProductP1}}`);
console.log(`P2 Product: {${ProductP2}}`);