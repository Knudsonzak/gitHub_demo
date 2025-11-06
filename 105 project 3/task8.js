const prompt = require("prompt-sync")();

function tableOf(a,b,c) {
    for (let i = b; i <= c; i++) {
        console.log(`${a} x ${i} = ${a * i}`);
    }
}

while (true) {
    let num1 = Number(prompt("the multiplication table for: "));
    let num2 = Number(prompt("Start at : "));
    let num3 = Number(prompt("End at: "));

    if (isNaN(num1) || isNaN(num2) || isNaN(num3)) {
        console.log("Invalid input, please enter numeric values.");
        break;
    }

    tableOf(num1,num2,num3);
}





