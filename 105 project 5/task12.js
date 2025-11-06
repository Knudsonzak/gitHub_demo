function arrayFindIndex(arr, callback) {
    for (let i = 0; i < arr.length; i++) {
        if (callback(arr[i], i, arr)) {
            return i;
        }
    }
    return -1;
}

let numbers = [1, 3, 8, 12, 15];
let people = [
    { name: "Alice", age: 25 },
    { name: "Bob", age: 30 },
    { name: "Charlie", age: 35 }
];

console.log("Numbers:", numbers);
let evenIndex = arrayFindIndex(numbers, function(num) {
    return num % 2 === 0;
});
console.log("Index of first even number:", evenIndex);

let largeIndex = arrayFindIndex(numbers, function(num) {
    return num > 20;
});
console.log("Index of first number > 20:", largeIndex);

console.log("People:", people);
let personIndex = arrayFindIndex(people, function(person) {
    return person.name === "Bob";
});
console.log("Index of Bob:", personIndex);
