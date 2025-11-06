const prompt = require("prompt-sync")();

function nthTermSeries1(n) {
    if (n === 1) return 2;
    return nthTermSeries1(n - 1) + 4 * (n - 1);
}

function nthTermFactorial(n) {
    if (n === 1) return 1;
    return n * nthTermFactorial(n - 1);
}

function nthTermFibonacci(n) {
    if (n === 1 || n === 2) return 1;
    return nthTermFibonacci(n - 1) + nthTermFibonacci(n - 2);
}

function hcf(a, b) {
    if (b === 0) return a;
    return hcf(b, a % b);
}

function lcm(a, b) {
    return (a * b) / hcf(a, b);
}

let num1 = Number(prompt('Enter nth for series 1 (2, 6, 14, ...): '));
console.log('nth term of series 1:', nthTermSeries1(num1));

let num2 = Number(prompt('Enter nth for factorial series (1, 2, 6, ...): '));
console.log('nth term factorial:', nthTermFactorial(num2));

let num3 = Number(prompt('Enter nth for Fibonacci series (1, 1, 2, ...): '));
console.log('nth term Fibonacci:', nthTermFibonacci(num3));

let a = Number(prompt('Enter first number for HCF/LCM: '));
let b = Number(prompt('Enter second number for HCF/LCM: '));
console.log('HCF:', hcf(a, b));
console.log('LCM:', lcm(a, b));



