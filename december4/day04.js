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
    if (n < 1 || Number.isNaN(n) || !Number.isInteger(n)) return "invalid input";
    let result = [];
    let init1 = 1;
    while (init1 <= 10) {
        result.push(n * init1);
        init1++;
    }
    return result;
}

// console.log(multiplicationTable(7));


// Next: Problem 4/8 — Count Digits
// Examples:
// - 12345 → 5
// - 908 → 3
// - 7 → 1

function digitCount(n) {
    if (n === 0) return 1;
    let digit = 0;
    while (n > 0) {
        n = n / 10;
        n = Math.floor(n);
        digit++;
    }
    return digit;
}

// console.log(digitCount(0));

// Problem 5/8 Reverce the Number

function reverseNumber(n) {
    let reverse = 0;

    while (n > 0) {
        let digit = n % 10;
        reverse = reverse * 10 + digit;
        n = Math.floor(n / 10);
    }
    return reverse;
}

// console.log(reverseNumber(1234));
// console.log(reverseNumber(507));



// Problem 6/8 — Prime Number Check

function isPrime(n) {
    if (n < 2) return "Non Prime";
    let times = Math.floor(n / 2);
    for (let i = 2; i <= times; i++) {
        if (n % i === 0) {
            return "Non Prime";
        }
    }
    return "Prime";
}

// console.log(isPrime(1));  // Non Prime
// console.log(isPrime(2));  // Prime
// console.log(isPrime(9));  // Non Prime
// console.log(isPrime(11)); // Prime
// console.log(isPrime(37)); // Prime


// Problem 7/8 — Pattern Printing

// *
// **
// ***
// ****
// *****

function pattern(n) {
    for (let i = 0; i < n; i++) {
        let row = "";
        for (let j = 0; j <= i; j++) {
            row += "*";
        }
        console.log(row);
    }
}

// pattern(9);


// Problem 8/8 — Find Maximum

let numbers = [12, 45, 7, 89, 23, 56];

function findMax(arr) {
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}

// console.log(findMax(numbers));
// console.log(findMax([5]));

// completed