// Problem 1/8 : Create a function that returns the sum of all natural numbers from 1 to n.


function sumNumbers(n) {
    let sum = 0;
    let i = 1;
    while (i <= n) {
        sum += i;
        i++;
    }
    return sum;
}

// console.log(sumNumbers(5));
// console.log(sumNumbers(3)); // 6
// console.log(sumNumbers(10)); // 55



// Problem 2/8 — Factorial

function factorial(n) {
    if (n < 0 || !Number.isInteger(n) ) return "Enter valid number";
    let i = 1;
    let fact = 1;
    while (i <= n) {
     fact = fact * i;
    i++;
    }
    return fact;
}

console.log(factorial(7.8));

