const startBtn = document.querySelector("#startBtn");
const status = document.querySelector("#status");

console.log("A");

const myPromise = new Promise((resolve, reject) => {
    console.log("B");

    setTimeout(() => {
        resolve("Data received");
        console.log("C");
    }, 2000);
});

console.log("D");

myPromise.then((result) => {
    console.log(result);
});

console.log("E");