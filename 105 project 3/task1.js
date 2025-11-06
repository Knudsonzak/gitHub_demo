const prompt = require("prompt-sync")();

function parrot() {
    let input = prompt("Enter a number: ");
    let num = Number(input);
    while (isNaN(num)) {
        console.log("Invalid number, try again.");
        input = prompt("Enter a number: ");
        num = Number(input);
    }
    return num;
}
parrot();