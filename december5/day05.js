// Utility Function 1/8

function calculateArea(length, width) {
    return length * width;
}


// console.log(calculateArea(5, 0));
// console.log(calculateArea(0, 0));
// console.log(calculateArea(-5, 4));


// Utility Function 2/8 — Celsius to Fahrenheit

function celsiusToFahrenheit(celsius) {
    let f = (celsius * 9 / 5) + 32;
    return f;
}

// console.log(celsiusToFahrenheit(37));


// Utility Function 3/8 — Even or Odd

function isEven(n) {
    return n % 2 === 0;
}

// console.log(isEven(6))

// console.log(isEven(-4));
// console.log(isEven(0));
// console.log(isEven(2.5));
// console.log(isEven("4"));   % operator string ko number mein convert kar deta hai



// Utility 4/8 — getMax(a, b)

function getMax(a, b) {
    if (a > b) return a;
    return b;
}

// console.log(getMax(10, 20)); // 20
// console.log(getMax(7, 3)); // 7
// console.log(getMax(-5, -2)); // -2
// console.log(getMax(5, 5)); // 5


// Utility 5/8 — isPositive(n)

function isPositive(n) {
    return n > 0;
}

// console.log(isPositive(5));
// console.log(isPositive(0));
// console.log(isPositive(-3));
// console.log(isPositive(0.5));


// Utility 6/8 — calculateDiscount(price, percentage)


function calculateDiscount(price, percentage) {
    if (price >= 0 && (percentage >= 0 && percentage <= 100)) {
        let discount = price * percentage / 100;
        discount = price - discount;
        return discount;
    } else {
        return "invalid input"
    }

}

// console.log(calculateDiscount(0, 10));
// console.log(calculateDiscount(1000, 100));
// console.log(calculateDiscount(1000, -5));
// console.log(calculateDiscount(1000, 101));


// Utility 7/8 — countVowels(str)
// String mein total vowels count karke return karo.

function countVowels(str) {
    let count = 0;
    for (let i = 0; i < str.length; i++) {
        if (str[i] === "a" || str[i] === "A" || str[i] === "e" || str[i] === "E" || str[i] === "i" || str[i] === "I" || str[i] === "o" || str[i] === "O" || str[i] === "u" || str[i] === "U") {
            count++;
        }
    }
    return count;
}

// console.log(countVowels("hello"));      // 2
// console.log(countVowels("javascript")); // 3
// console.log(countVowels("AEIOU"));      // 5
// console.log(countVowels("xyz"));        // 0
// console.log(countVowels(""));           // 0



// Utility 8/8 — reverseString(str)

function reverseString(str) {
    let reverce = "";
    for (let i = str.length - 1; i >= 0; i--) {
        reverce += str[i];
    }
    return reverce;
}

// console.log(reverseString("hwll"));
// console.log(reverseString("hello"));
// console.log(reverseString("a"));
// console.log(reverseString(""));
// console.log(reverseString("12345"));
