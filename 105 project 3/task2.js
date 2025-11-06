const prompt = require("prompt-sync")();

let input1 = prompt("Enter a number: ");
let num1 = Number(input1);
while(isNaN(num1)){
    console.log("Invalid number, try again.");
    input1 = prompt("Enter a number: ");
    num1 = Number(input1);
}
console.log("thanks");


let input2 = prompt("Enter another number: ");
let num2 = Number(input2);
while(isNaN(num2)){
    console.log("Invalid number, try again.");
    input2 = prompt("Enter a number: ");
    num2 = Number(input2);
}
console.log("thanks");




function difOfSquares(a, b) {

    return (a * a) - (b * b);
}

console.log(difOfSquares(num1, num2));

