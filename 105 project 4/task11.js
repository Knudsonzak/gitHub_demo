const prompt = require("prompt-sync")();

let str = prompt("Enter a string to invert case: ");
console.log(invertCase(str));
function invertCase(str) {
    let out = '';
    for (let i = 0; i < str.length; i++) {
        const ch = str.charCodeAt(i);
        if(ch >= 97 && ch <= 122){
            out += String.fromCharCode(ch - 32);
        } else if (ch >= 65 && ch <= 90) {
            out += String.fromCharCode(ch + 32);
        } else {
            out += String.fromCharCode(ch);
        }
    }
    return out;
}