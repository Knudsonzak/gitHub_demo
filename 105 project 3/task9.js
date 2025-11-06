const prompt = require("prompt-sync")();

function Tables(x, y, a, b) {
    for (let num = x; num <= y; num++) {
        for (let i = a; i <= b; i++) {
            console.log(`${num} x ${i} = ${num * i}`);
        }
        console.log("\n"); 
    }
}

while (true) {
    let x = Number(prompt("Enter the starting number : "));
    let y = Number(prompt("Enter the ending number : "));
    let a = Number(prompt("Enter the starting multiplier : "));
    let b = Number(prompt("Enter the ending multiplier : "));

    if (isNaN(x) || isNaN(y) || isNaN(a) || isNaN(b)) {
        console.log("Invalid number entered.");
        break;
    }

        Tables(x, y, a, b);
}
