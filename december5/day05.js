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

function getMax(a, b){
    if(a>b) return a;
    return b;  
}

// console.log(getMax(10, 20)); // 20
// console.log(getMax(7, 3)); // 7
// console.log(getMax(-5, -2)); // -2
// console.log(getMax(5, 5)); // 5


// Utility 5/8 — isPositive(n)

function isPositive(n){
    return n > 0 ;
}

// console.log(isPositive(5));
// console.log(isPositive(0));
// console.log(isPositive(-3));
// console.log(isPositive(0.5));


// Utility 6/8 — calculateDiscount(price, percentage)


function calculateDiscount(price, percentage){
    if(price >= 0 && (percentage >= 0 && percentage <= 100) ){
    let discount = price*percentage / 100;
      discount = price - discount;
      return discount;
    }else {
        return "invalid input"
    }

}

console.log(calculateDiscount(0, 10));
console.log(calculateDiscount(1000, 100));
console.log(calculateDiscount(1000, -5));
console.log(calculateDiscount(1000, 101));

