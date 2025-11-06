const prompt = require("prompt-sync")();
var addArray = [3,5,6,2,10,15,7]
console.log(addArray);

let numAdd = prompt("what number would you like to Add: ")
let indexAdd = prompt("what index would you like to add it too: ")
console.log(add(numAdd,indexAdd ))

function add(a,b){
    addArray.splice(indexAdd, 0, numAdd);
    return addArray;
}