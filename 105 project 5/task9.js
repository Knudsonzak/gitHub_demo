function arrayIncludes(arr, searchElement, fromIndex = 0) {
    let startIndex = fromIndex < 0 ? Math.max(0, arr.length + fromIndex) : fromIndex;
    
    for (let i = startIndex; i < arr.length; i++) {
        if (arr[i] === searchElement) {
            return true;
        }
    }
    return false;
}

let fruits = ["apple", "banana", "orange", "grape"];
let numbers = [1, 2, 3, 4, 5];

console.log("Fruits:", fruits);
console.log("Includes 'banana'?", arrayIncludes(fruits, "banana"));
console.log("Includes 'mango'?", arrayIncludes(fruits, "mango"));

console.log("Numbers:", numbers);
console.log("Includes 3?", arrayIncludes(numbers, 3));
console.log("Includes 3 from index 3?", arrayIncludes(numbers, 3, 3));
console.log("Includes 6?", arrayIncludes(numbers, 6));
