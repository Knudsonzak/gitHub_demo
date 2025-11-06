const prompt = require("prompt-sync")();

function calcMenu() {
    console.log("Please select an option:");
    console.log("1. Add");
    console.log("2. Subtract");
    console.log("3. Multiply");
    console.log("4. Divide");
    console.log("5. Quit");
    let option = Number(prompt("Enter your choice: "));
    return option;
}

let exit = false;
while (!exit) {
    let option = calcMenu();
    while (option < 1 || option > 5 || isNaN(option)) {
        option = Number(prompt("Select a valid option: "));
    }
    if (option === 1) {
        let first_num = Number(prompt("Please enter a number: "));
        let second_num = Number(prompt("Please enter another number: "));
        console.log(`The sum is ${first_num + second_num}`);
    } else if (option === 2) {
        let first_num = Number(prompt("Please enter a number: "));
        let second_num = Number(prompt("Please enter another number: "));
        console.log(`The difference is ${first_num - second_num}`);
    } else if (option === 3) {
        let first_num = Number(prompt("Please enter a number: "));
        let second_num = Number(prompt("Please enter another number: "));
        console.log(`The product is ${first_num * second_num}`);
    } else if (option === 4) {
        let first_num = Number(prompt("Please enter a number: "));
        let second_num = Number(prompt("Please enter another number: "));
        if (second_num === 0) {
            console.log("Cannot divide by zero.");
        } else {
            console.log(`The quotient is ${first_num / second_num}`);
        }
    } else if (option === 5) {
        console.log("GoodBye");
        exit = true;
    }
}