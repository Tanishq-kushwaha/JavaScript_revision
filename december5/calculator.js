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
    return a / b;
}





function calculate(a, b, operator){
    if(operator === "+"){
        add();
    }
    if(operator === "-"){
        subtract();
    }
    if(operator === "*"){
        multiply();
    }
    if(operator === "/"){
        divide();
    }
}
