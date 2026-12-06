// Snippet 1/5 — Scope
// function test() {
//     if (true) {
//         let core = 90;
//     }

//     console.log(score);
// }

// test();


// Questions:
// 1. Kya output 90 aayega ya error?
// 2. Agar error aayega, toh exactly kyun?
// 3. Is code ko correct karne ke liye minimum change kya karoge?







// Snippet 2/5 — Hoisting
// function test() {
//     console.log(a);
//     var a = 50;
//     console.log(a);
// }

// test();


// Predict karo:
// 1. First output?
// 2. Second output?
// 3. Error aayega ya nahi?





// Snippet 3/5 — Temporal Dead Zone
function test() {
    console.log(a);
    let a = 50;
    console.log(a);
}

// test();


// Batao:
// 1. First console.log() kya karega?
// 2. Second console.log() execute hoga?
// 3. Error ka exact type kya hoga?




// Snippet 4/5 — Closure
function counter() {
    let count = 0;

    return function () {
        count++;
        return count;
    };
}

const a = counter();
const b = counter();

// console.log(a());
// console.log(a());
// console.log(b());


// Predict all three outputs.



// Snippet 5/5 — Scope + Shadowing
let value = 100;

function test() {
    let value = 200;

    function inner() {
        console.log(value);
    }

    return inner;
}

const result = test();
result();


// Batao:
// 1. Output kya hoga?
// 2. test() finish hone ke baad bhi inner() value access kaise kar raha hai?
// 3. Global value = 100 kyun print nahi hoga?