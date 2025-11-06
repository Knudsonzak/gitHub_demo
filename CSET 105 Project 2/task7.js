const prompt = require("prompt-sync")();

let option = Number(prompt("Please select an option: \n" +
    "1. Add \n"+
    "2. Subtract \n"+
    "3. Multiply \n" +
    "4. Divide \n" +
    "5. Quit \n"));

do {
  option = Number(prompt("Select a valid option: "));
} while (option < 1 || option > 5);
console.log("You selected option:", option);

if(option === 1){
    let first_num = Number(prompt("Please enter a number: "));
    let second_num = Number(prompt("Please another a number: "));
    console.log(`The sum is ${first_num + second_num}`);
}
else if(option === 2){
    let first_num = Number(prompt("Please enter a number: "));
    let second_num = Number(prompt("Please another a number: "));
    console.log(`The sum is ${first_num - second_num}`);
}

else if(option === 3){
    let first_num = Number(prompt("Please enter a number: "));
    let second_num = Number(prompt("Please another a number: "));
    console.log(`The sum is ${first_num * second_num}`);
}

else if (option === 4){
    let first_num = Number(prompt("Please enter a number: "));
    let second_num = Number(prompt("Please another a number: "));
    console.log(`The sum is ${first_num / second_num}`);
}
if(option ===5){
    console.log("GoodBye")
}

