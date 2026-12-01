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
    if (n < 0 || !Number.isInteger(n)) return "Enter valid number";
    let init = 1;
    let fact = 1;
    while (init <= n) {
        fact = fact * init;
        init++;
    }
    return fact;
}

// console.log(factorial(6));


// Problem 3/8 — Multiplication Table


function multiplicationTable(n) {
    if(n < 1 || Number.isNaN(n) || !Number.isInteger(n) ) return "invalid input";
    let result = [];
    let init1 = 1;
    while (init1 <= 10) {
        result.push(n * init1);
        init1++;
    }
    return result;
}

console.log(multiplicationTable(7));