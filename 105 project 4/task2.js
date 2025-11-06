const prompt = require("prompt-sync")();
function fib_siries(times){
    let startNum = 1;
    let preNum = 0;

    let array=[ ];

    for (let i = 0; i < times; i++) {
        array[i] = startNum;
        let nextNum = preNum + startNum;
        preNum = startNum;
        startNum = nextNum
        
    }
    return array[times - 1];
}

let times = prompt("What number do you want to find: ");
console.log(fib_siries(times));