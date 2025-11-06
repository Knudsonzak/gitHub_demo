const prompt = require("prompt-sync")();

let num = prompt("Enter an integer to reverse: ");

console.log(reverseInteger(num));

function reverseInteger(n) {
  const match = n.match(/^([+-]?)(\d+)$/);
  if (!match) {
    console.log('Invalid input. Please enter an integer like 123 or -45.');
    process.exit(1);
  }
  const sign = match[1] === '-' ? -1 : 1;
  const digits = match[2];
  let reversedDigits = digits.split('').reverse().join('');
  return sign * Number(reversedDigits);
}
