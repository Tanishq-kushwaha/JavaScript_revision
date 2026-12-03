const add = function (a, b) {
    return a + b;
}

const subtract = function (a, b) {
    return a - b;
}

const multiply = function (a, b) {
    return a * b;
}

const divide = function (a, b) {
    if(b === 0) return "Cannot divide by zero";
    return a / b;
}





function calculate(a, b, operator){
    if(operator === "+"){
       return add(a, b);
    }
     else if(operator === "-"){
       return subtract(a, b);
    }
     else if(operator === "*"){
       return multiply(a, b);
    }
     else if(operator === "/"){
       return divide(a, b);
    }
    else{
        return "Invalid operator";
    }
}

console.log(calculate(10, 5, "+"));
console.log(calculate(10, 5, "-"));
console.log(calculate(10, 5, "*"));
console.log(calculate(10, 5, "/"));
console.log(calculate(10, 0, "/"));
console.log(calculate(10, 5, "%"));
