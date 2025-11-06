const nestedArray = [[1, 2], [3, 4], [5, 6]];

const flattened = nestedArray.reduce((acc, currentArray) => {
    return acc.concat(currentArray);
}, []);

console.log(flattened); 