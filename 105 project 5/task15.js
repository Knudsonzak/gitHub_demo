function arrayReverse(arr) {
    let result = [];
    
    for (let i = arr.length - 1; i >= 0; i--) {
        result[result.length] = arr[i];
    }
    
    return result;
}

let numbers = [1, 2, 3, 4, 5];
let fruits = ["apple", "banana", "cherry", "date"];
let mixed = [true, 42, "hello", null];

console.log("Original numbers:", numbers);
console.log("Reversed numbers:", arrayReverse(numbers));

console.log("Original fruits:", fruits);
console.log("Reversed fruits:", arrayReverse(fruits));

console.log("Original mixed:", mixed);
console.log("Reversed mixed:", arrayReverse(mixed));

console.log("Original arrays unchanged:");
console.log("Numbers:", numbers);
console.log("Fruits:", fruits);
