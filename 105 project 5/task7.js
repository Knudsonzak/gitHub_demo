function arrayEvery(arr, callback) {
    for (let i = 0; i < arr.length; i++) {
        if (!callback(arr[i], i, arr)) {
            return false;
        }
    }
    return true;
}

let numbers = [2, 4, 6, 8];
let allEven = arrayEvery(numbers, function(num) {
    return num % 2 === 0;
});

let mixed = [2, 4, 5, 8];
let allEvenMixed = arrayEvery(mixed, function(num) {
    return num % 2 === 0;
});

console.log("Numbers:", numbers);
console.log("All even?", allEven);
console.log("Mixed:", mixed);
console.log("All even?", allEvenMixed);
