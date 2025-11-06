function arrayUnshift(arr, ...elements) {
    let result = [];
    
    for (let i = 0; i < elements.length; i++) {
        result[result.length] = elements[i];
    }
    
    for (let i = 0; i < arr.length; i++) {
        result[result.length] = arr[i];
    }
    
    return result;
}

let numbers = [3, 4, 5];
let fruits = ["banana", "cherry"];
let emptyArray = [];

console.log("Original numbers:", numbers);
let unshiftedNumbers = arrayUnshift(numbers, 1, 2);
console.log("After unshift(1, 2):", unshiftedNumbers);

console.log("Original fruits:", fruits);
let unshiftedFruits = arrayUnshift(fruits, "apple");
console.log("After unshift('apple'):", unshiftedFruits);


