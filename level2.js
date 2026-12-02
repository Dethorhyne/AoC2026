const { GetInput } = require('./helpers');

let inputs = GetInput("input2.txt", data => {
    return data.replace(/\r/g, '').split('\n');
})[0].split('');

const WayPointWheel = { 'r': 0, 'o': 1, 'y': 2, 'g': 3, 'b': 4, 'v': 5 }
const WayPointWheelIndexes = { 0 : 'r', 1 : 'o', 2 : 'y', 3 : 'g', 4 : 'b', 5 : 'v' }
const NumberOfWaypoints = Object.entries(WayPointWheel).length;

function DetermineNextPosition(currentChar, newChar)
{
    const currentPos = WayPointWheel[currentChar];
    const newPos = WayPointWheel[newChar];

    return currentPos == newPos ? NumberOfWaypoints : currentPos < newPos ? newPos - currentPos : (NumberOfWaypoints - currentPos) + newPos;
}

let ProgramDistance = 0;

let FurthestOrder = { 'r': 0 }

for(let i = NumberOfWaypoints-1; i > 0; i--)
{
    FurthestOrder[WayPointWheelIndexes[i]] = 0;
}

inputs.forEach((input, index) => {
    const Distance = DetermineNextPosition(index == 0 ? WayPointWheelIndexes[0] : inputs[index - 1], input);
    ProgramDistance += Distance;
    FurthestOrder[input]++;
});

console.log(`P1 Total Distance: ${ProgramDistance}`);

let CharacterSwapDeduction = 0;

let FurthestDistance = 0;

for(const [key, value] of Object.entries(FurthestOrder))
{
    const index = WayPointWheel[key];
    if(index > 0 ) 
        CharacterSwapDeduction++;

    if(value == 0) 
        continue;

    FurthestDistance += (NumberOfWaypoints - CharacterSwapDeduction);

    if(value > 1) {
        FurthestDistance += (value - 1) * (NumberOfWaypoints);
    }
    CharacterSwapDeduction = 0;
}

console.log(`P2 Total Distance: ${FurthestDistance}`);