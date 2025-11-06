const prompt = require("prompt-sync")();
var removeArray = [3,5,6,7,8,10,15];
console.log(removeArray);

let numRemove = prompt("what number index would you like to remove: ")
console.log(remove(numRemove))

function remove(N){
    
    removeArray.splice(N,1)

    return removeArray;
    }