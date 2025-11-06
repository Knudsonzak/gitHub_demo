const prompt = require("prompt-sync")();

let arr = [ ];
let num = Number(prompt("How many numbers should go in the array: "));

for(let i = 0; i < num; i++){
    let numbers = Number(prompt("enter a number: "));
    arr.push(numbers)
}

function sumofArray(nums){
    let total = 0;
    for (let i = 0; i < nums.length; i++) {
        total += nums[i];        
    }
    return total;
}
console.log(sumofArray(arr));