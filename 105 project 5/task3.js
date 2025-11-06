function customMap(array, callback) {
    const result = [];
    for (let i = 0; i < array.length; i++) {
        result.push(callback(array[i], i, array));
    }
    return result;
}

function doubleNumbers(numbers) {
    return customMap(numbers, num => num * 2);
}


const nums = [1, 2, 3, 4, 5];

console.log('Original numbers:', nums);
console.log('Doubled:', doubleNumbers(nums));


