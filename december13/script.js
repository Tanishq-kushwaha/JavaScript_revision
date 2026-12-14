const startBtn = document.querySelector("#startBtn");
const status = document.querySelector("#status");


// const myPromise = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         resolve("Data received!");
//     }, 2000);
// });



// function getNumber() {
//     return Promise.resolve(10);
// }

// async function showResult() {
//     const response = await getNumber();
//     return (response * 2);
// }

// const result = showResult();
// // console.log(result);
// result.then((value) => console.log("Final result:", value));

async function getData() {
    try {
        const result = await Promise.reject("Server error");
        console.log(result);
    } catch (error) {
        console.log("Handled:", error);
    }
}

getData();