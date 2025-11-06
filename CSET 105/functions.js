const prompt = require("prompt-sync")();
// function greet(name) {
//     console.log("hello, " + name + "!");
// }

// greet("Zak");


// function onePlusAvg(x, y, ) {
//     return 1 + (x + y) / 2;
// }

// let a = 1;
// let b = 3;
// let c = 4;

// console.log("One plus Average of a and b is ", onePlusAvg(a, b));
// console.log("One plus Average of b and c is ", onePlusAvg(b, c));
// console.log("One plus Average of a and c is ", onePlusAvg(a, c));
// console.log("One plus Average of 10 and 100 is ", onePlusAvg(10, 100));

// function areaOfCircle(radius) {
//     return Math.PI * radius * radius;
// }
// console.log("Area of circle with radius 2 is ", areaOfCircle(2));


// function login(username, password) {
//     console.log(`${username}, Logged in successfully`);
// }
// login('John', 'secret');
// login('Jane');


number1 = inputNumber();
console.log("Thank You!");
number2 = inputNumber();
console.log(number1 * number1 - number2 * number2);


function inputNumber(){
    
    let input = prompt("Enter a number");
    let number1 = Number(input);
    while(isNaN(number1)){
        console.log("this is not a number");
        number1 = Number(input);

    }
    return number1;
}

var x = 10;

if(true){
    let y = 20;
    let z = 30;
    console.log(x + y + z);
}

const halve = function(n) {
    return n / 2;
}
let n = 10;
console.log(halve(100));
console.log(n);



const horn = ()=>{
    console.log("Toot");
}
horn();


// function chicken() {
//     return egg();
// }
// function egg() {
//     return chicken();
// }
// console.log(chicken() + " came first.");


function minus(a, b) {
    if(b===undefined) return -a;{
        }
    return a - b;
}

function login(user, pass) {
    console.log(pass);
    console.log(`${user} logged in`);
}

login();
login(`John`, `secret`);
login("Jane");


function power(base, exponent = 2) {
    let result = 1;
    for (let count = 0; count < exponent; count++) {
        result *= base;
    }
    return result;
}
console.log(power(4));
console.log(power(2, 6));
console.log(power(3, 3));