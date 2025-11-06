// const prompt = require("prompt-sync")();

// var groceries = ["milk", "eggs", "Juice" ];

// console.log(groceries[1]);

// console.log(groceries[0]);
// console.log(groceries[3]);

// groceries[1] = "organic eggs";
// console.log(groceries);

// for(var i = 0; i < groceries.length; i++){
//     var item = groceries[i];
//     console.log(`item ${i}: ${item}` );
// }

// let colors = ['red', 'blue', 'green', ];

// for(const color of colors){
//     console.log(color);
// }

// groceries.push("cookies");
// groceries.unshift("bananas");

// console.log(groceries)

// var lastItem = groceries.pop();
// console.log(lastItem);

// var firstItem = groceries.shift();

// console.log(firstItem);

// console.log(groceries);

// var items = ['a', 'b', 'c', 'd', 'e']

// var resultIndex = items.indexOf("a");
// console.log(resultIndex);


// var good = ["mario", "luigi", "kirby", "yoshi"];
// var bad = ["bowser", "koopa troopa", "gooba"]

// var goodAndBad = good.concat(bad);
// console.log(goodAndBad);

// console.log(goodAndBad.slice(3));

// let arr = [1,2,3,4]
// arr.splice(1,0,7,8,9);
// console.log(arr);



// let itemz =[
//     [1,2],
//     [3,4],
//     [5,6]
// ];
// console.table(itemz);

// console.log(itemz[0][0]);
// console.log(itemz[0][1]);
// console.log(itemz[1][0]);
// console.log(itemz[1][1]);
// console.log(itemz);


// function generateArray(N){
//     let arr = [ ];

//     for(let i = 0; i<N; i++){
//         arr.push(i)
//     }
//     return  arr;
// }

// let N = parseInt(prompt("Enter a number: "));

// console.log(generateArray(N))

// let x = "hi how are you";

// console.log(x[2]);

// console.log("coconuts".slice(4,7));

// console.log("la".repeat(3));



// function sumOne(a,b){
//     return a+b;
// }

// var myA = [5,4];
// console.log(sumOne(...myA));

// function showArg(a,b, ...arg){
//     console.log("a= " ,a);
//     console.log("b= ",b);
//     console.log("rest= ", arg);
// }
// showArg(1,2,3,4,5,6,7,8,9,0);

// function max(...numbers){
//     return Math.max(...numbers);
// }
// console.log(max(3,4,5,6,7,8,19));


// function max(...numbers){
//     let result = -Infinity;
//     for(let number of numbers){
//         if(number > result) result = number;
//     }
//     return result;
// }

// console.log(max(41,1,9,-2));


// function greet(message, ...names){
//     for(let name of names){
//         console.log(`${message}, ${name}`)
//     }
// }
// greet("hello", "zak", "knudson");


// more about arrays / lecture 5



function sumOfTwoNumbers(){
    let sum = 4+5;
    console.log(sum);
}
const result = sumOfTwoNumbers();
console.log(result);


function sum(f){
    f();
}
function func(){
    console.log("i am func");

}

sum(func);

function runFunction(f){
    f();
}
function goodbye(f){
    console.log("goodbye world");
}
function helloWorld(){
    console.log("hello world");

}
runFunction(goodbye);
runFunction(helloWorld);



function formalGreeting() {
    console.log("How are you?");
}
function casualGreeting() {
    console.log("What's up?");
}
function greet(type, greetFormal, greetCasual) {
    if (type === 'formal') {
        greetFormal(); //a function reference
    } else if (type === 'casual') {
        greetCasual(); // Added () to call the function
    }
}
greet('casual', formalGreeting, casualGreeting);
greet('formal', formalGreeting, casualGreeting);


const arr1 = [1,2,3];
const arr2 = [];

for (let i = 0; i < arr1.length; i++) {
    arr2.push(arr1[i] * 2);
    
}
console.log(arr2);


function doubleItems(item){
    return item * 2;
}

const arr3 = [1,2,3];
const arr4 = arr3.map(doubleItems);
console.log(arr4);


const birthYear = [1975, 1997, 1995, 1985];
const ages = birthYear.map(year => 2025 - year);
console.log(ages);





let number = [1,2,3,4,5,6];

let evenNumber = number.filter((num) => num % 2 === 0);
console.log(evenNumber);

let oddNumber = number.filter((num) => num % 2 !== 0);
console.log(oddNumber);

let numbers = [10,20,30,40,50];
let results = numbers.filter((num,index) => index%2 ===0);
console.log(results);



const persons = [
    {name: "zak", age: 43},
    {name: "sara", age: 11},
    {name: "mary", age: 7},
    {name: "mark", age: 28},
];
console.log("");
const fullAge = persons.filter((person) => person.age >= 18);
console.log(fullAge);


let student= {
    name: "zak",
    age: 43,
    grade: "A",
    courses: ["html", "css", "js"],
}
console.log(student.name);
console.log(student["age"]);


const arr5 = [1,2,3,4,5,6];
const reduced = arr5.reduce((total, currentValue) => total + currentValue);
console.log(reduced);

const strArray = ['javaScript', 'python', 'ruby'];
function mapForEach(arr, fn){
    const newArr = [];
    for(let i = 0; i < arr.length; i++){
        newArr.push(
            fn(arr[i])
        );
    }
    return newArr;
}
const lenArray = mapForEach(strArray, function(item){
    return item.length;
});
console.log(lenArray);



let numbers1 = [0, 1 , 2, 3, 10, 20, 30 ];
numbers1.sort((a,b) => a - b);
console.log(numbers1);


console.log(numbers1.fill(0, 2, 5));