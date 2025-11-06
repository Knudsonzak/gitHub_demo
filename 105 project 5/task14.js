function arrayFill(arr, value, start = 0, end = arr.length) {
    let result = [...arr]; 
    let startIndex = start < 0 ? Math.max(0, arr.length + start) : start;
    let endIndex = end < 0 ? Math.max(0, arr.length + end) : Math.min(end, arr.length);
    
    for (let i = startIndex; i < endIndex; i++) {
        result[i] = value;
    }
    
    return result;
}

let numbers = [1, 2, 3, 4, 5];
let letters = ['a', 'b', 'c', 'd', 'e'];

console.log("Original numbers:", numbers);
console.log("Fill with 0:", arrayFill(numbers, 0));
console.log("Fill with 9 from index 2:", arrayFill(numbers, 9, 2));

console.log("Original letters:", letters);
console.log("Fill with 'x':", arrayFill(letters, 'x'));
console.log("Fill with 'z' from index 2:", arrayFill(letters, 'z', 2));


