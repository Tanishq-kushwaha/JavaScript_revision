const startBtn = document.querySelector("#startBtn");
const status = document.querySelector("#status");


// const myPromise = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         resolve("Data received!");
//     }, 2000);
// });

// Promise.resolve(10)
//     .then((value) => {
//         console.log(value);
//         return value * 2;
//     })
//     .then((value) => {
//         console.log(value);
//     })
//     .then((value)=>{
//         console.log(value);
//     });

function getNumber() {
    return Promise.resolve(10);
}

async function showResult() {
    
}

showResult();