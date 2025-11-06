function arraySome(arr, callback) {
    for (let i = 0; i < arr.length; i++) {
        if (callback(arr[i], i, arr)) {
            return true;
        }
    }
    return false;
}

let numbers = [1, 3, 5, 8];
let hasEven = arraySome(numbers, function(num) {
    return num % 2 === 0;
});

let oddNumbers = [1, 3, 5, 7];
let hasEvenOdd = arraySome(oddNumbers, function(num) {
    return num % 2 === 0;
});

console.log("Numbers:", numbers);
console.log("Has even?", hasEven);
console.log("Odd numbers:", oddNumbers);
console.log("Has even?", hasEvenOdd);
