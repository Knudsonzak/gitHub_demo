function arrayJoin(arr, separator = ",") {
    if (arr.length === 0) {
        return "";
    }
    
    let result = "";
    
    for (let i = 0; i < arr.length; i++) {
        result += arr[i];
        if (i < arr.length - 1) {
            result += separator;
        }
    }
    
    return result;
}

let fruits = ["apple", "banana", "orange"];
let numbers = [1, 2, 3, 4, 5];
let mixed = ["hello", 123, true, "world"];

console.log("Fruits:", fruits);
console.log("Default join:", arrayJoin(fruits));
console.log("Join with ' | ':", arrayJoin(fruits, " | "));

console.log("Numbers:", numbers);
console.log("Join with '-':", arrayJoin(numbers, "-"));

console.log("Mixed:", mixed);
console.log("Join with ' ':", arrayJoin(mixed, " "));

console.log("Empty array:", arrayJoin([]));
