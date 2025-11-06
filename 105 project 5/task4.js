function customFilter(array, callback) {
    const result = [];
    for (let i = 0; i < array.length; i++) {
        if (callback(array[i], i, array)) {
            result.push(array[i]);
        }
    }
    return result;
}

function getEvenNumbers(numbers) {
    return customFilter(numbers, num => num % 2 === 0);
}


const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

console.log('Original numbers:', nums);
console.log('Even numbers:', getEvenNumbers(nums));
