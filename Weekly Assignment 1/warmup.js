const prompt = require("prompt-sync")();

let num1 = Number(prompt("what is your number "));
let num2 = Number(prompt("what is your number "));

console.log(numPlace(num1,num2))

function numPlace(x,y){
    return Math.floor(x/(10**y)%10);
}