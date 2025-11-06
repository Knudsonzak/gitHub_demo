function arrayIndexOf(arr, searchElement, fromIndex = 0) {
    let startIndex = fromIndex < 0 ? Math.max(0, arr.length + fromIndex) : fromIndex;
    
    for (let i = startIndex; i < arr.length; i++) {
        if (arr[i] === searchElement) {
            return i;
        }
    }
    return -1;
}

let fruits = ["apple", "banana", "orange", "banana", "grape"];
let numbers = [1, 2, 3, 4, 5, 3, 7];

console.log("Fruits:", fruits);
console.log("Index of 'banana':", arrayIndexOf(fruits, "banana"));


console.log("Numbers:", numbers);
console.log("Index of 3:", arrayIndexOf(numbers, 3));

