// console.log("Start");

// function greet() {
//     console.log("Inside function");
// }

// greet();

// console.log("End");



// Snippet 2/10

// console.log("A");

// setTimeout(() => {
//     console.log("B");
// }, 0);

// console.log("C");


// Snippet 3/10

// console.log("Start");

// setTimeout(() => {
//     console.log("Timer");
// }, 0);

// Promise.resolve().then(() => {
//     console.log("Promise");
// });

// console.log("End");

// Snippet 4/10


// console.log("A");

// setTimeout(() => {
//     console.log("B");

//     Promise.resolve().then(() => {
//         console.log("C");
//     });
// }, 0);

// Promise.resolve().then(() => {
//     console.log("D");
// });

// console.log("E");



// Snippet 5/10 — Nested Promise


// console.log("Start");

// Promise.resolve().then(() => {
//     console.log("A");

//     Promise.resolve().then(() => {
//         console.log("B");
//     });

//     console.log("C");
// });

// console.log("End");

// Snippet 6/10 — Mixed execution

// console.log("1");

// setTimeout(() => {
//     console.log("2");

//     Promise.resolve().then(() => {
//         console.log("3");
//     });

//     console.log("4");
// }, 0);

// Promise.resolve().then(() => {
//     console.log("5");

//     setTimeout(() => {
//         console.log("6");
//     }, 0);
// });

// console.log("7");




// Snippet 7/10 — Function + Promise


// function first() {
//     console.log("A");

//     Promise.resolve().then(() => {
//         console.log("B");
//     });

//     console.log("C");
// }

// console.log("Start");

// first();

// console.log("End");

// Snippet 8/10 — Two Promises + Timer

// console.log("Start");

// Promise.resolve().then(() => {
//     console.log("A");
// });

// setTimeout(() => {
//     console.log("B");
// }, 0);

// Promise.resolve().then(() => {
//     console.log("C");
// });

// console.log("End");


// Snippet 9/10 — Timer ke andar Timer

// console.log("A");

// setTimeout(() => {
//     console.log("B");

//     setTimeout(() => {
//         console.log("C");
//     }, 0);

//     Promise.resolve().then(() => {
//         console.log("D");
//     });

//     console.log("E");
// }, 0);

// console.log("F");


// Snippet 10/10 — Final Challenge

// console.log("Start");

// async function test() {
//     console.log("A");

//     await Promise.resolve();

//     console.log("B");
// }

// test();

// Promise.resolve().then(() => {
//     console.log("C");
// });

// console.log("End");