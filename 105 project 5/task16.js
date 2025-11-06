function arrayShift(arr) {
    if (arr.length === 0) {
        return undefined;
    }
    
    let firstElement = arr[0];
    let result = [];
    
    for (let i = 1; i < arr.length; i++) {
        result[result.length] = arr[i];
    }
    
    return {
        removedElement: firstElement,
        newArray: result
    };
}

let numbers = [1, 2, 3, 4, 5];
let fruits = ["apple", "banana", "cherry"];
let singleItem = [42];
let emptyArray = [];

console.log("Original numbers:", numbers);
let shiftedNumbers = arrayShift(numbers);
console.log("Shifted element:", shiftedNumbers.removedElement);
console.log("New array:", shiftedNumbers.newArray);

console.log("Original fruits:", fruits);
let shiftedFruits = arrayShift(fruits);
console.log("Shifted element:", shiftedFruits.removedElement);
console.log("New array:", shiftedFruits.newArray);

console.log("Single item:", singleItem);
let shiftedSingle = arrayShift(singleItem);
console.log("Shifted element:", shiftedSingle.removedElement);
console.log("New array:", shiftedSingle.newArray);

console.log("Empty array:", emptyArray);
let shiftedEmpty = arrayShift(emptyArray);
console.log("Shifted result:", shiftedEmpty);
