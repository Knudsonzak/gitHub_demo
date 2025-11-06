function arrayFind(arr, callback) {
    for (let i = 0; i < arr.length; i++) {
        if (callback(arr[i], i, arr)) {
            return arr[i];
        }
    }
    return undefined;
}

let numbers = [1, 3, 8, 12, 15];
let people = [
    { name: "Alice", age: 25 },
    { name: "Bob", age: 30 },
    { name: "Charlie", age: 35 }
];

console.log("Numbers:", numbers);
let firstEven = arrayFind(numbers, function(num) {
    return num % 2 === 0;
});
console.log("First even number:", firstEven);

let firstLarge = arrayFind(numbers, function(num) {
    return num > 20;
});
console.log("First number > 20:", firstLarge);

console.log("People:", people);
let foundPerson = arrayFind(people, function(person) {
    return person.age > 28;
});
console.log("First person over 28:", foundPerson);
