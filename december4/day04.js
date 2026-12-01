// Problem: Create a function that returns the sum of all natural numbers from 1 to n.


function sumNumbers(n) {
    let sum = 0;
    let i = 1;
    while (i <= n) {
        sum +=  i;
        i++;
    }
    return sum;
}

console.log(sumNumbers(5));
console.log(sumNumbers(3)); // 6
console.log(sumNumbers(10)); // 55