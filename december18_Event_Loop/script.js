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