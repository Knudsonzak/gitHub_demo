const prompt = require("prompt-sync")();

let num1 = Number(prompt("Enter the first number: "));
let num2 = Number(prompt("Enter the second number: "));

console.log("The minimum is:", minTwo(num1, num2));

let num3 = Number(prompt("Enter the second number: "));
let num4 = Number(prompt("Enter the second number: "));
let num5 = Number(prompt("Enter the second number: "));

console.log("The minimum is:", minThree(num3, num4, num5));



let num6 = Number(prompt("Enter the first number: "));
let num7 = Number(prompt("Enter the second number: "));
let num8 = prompt("Enter the third number (or press Enter to skip): ");
last = num8 === "" ? undefined : Number(num8);

if (num8 === "") {
    console.log("The minimum is:", findMin(num6, num7));
} else {
    console.log("The minimum is:", findMin(num6, num7, num8));
}


function minTwo(a, b) {
    return a < b ? a : b;
}

function minThree(a, b, c) {
    return minTwo(minTwo(a, b), c);
}

function findMin(a, b, c) {
    if (c === undefined) {
        return minTwo(a, b);
    } else {
        return minThree(a, b, c);
    }
}

