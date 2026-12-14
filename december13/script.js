const startBtn = document.querySelector("#startBtn");
const status = document.querySelector("#status");


const myPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
        reject("Something went wrong!");
    }, 2000);
});

console.log(myPromise);
console.log(myPromise);