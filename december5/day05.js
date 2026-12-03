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
    if (n % 2 === 0) return true;
    return false;
}

// console.log(isEven(7))