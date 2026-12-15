const startBtn = document.querySelector("#startBtn");
const status = document.querySelector("#status");

startBtn.addEventListener("click", () => {
    status.textContent = "Loading...";
    startBtn.disabled = true;


    simulateTask(true)
        .then((result) => {
            status.textContent = result;

        })
        .catch((error) => {
            status.textContent = `Error: ${error}`;
        })
        .finally(() => {
            startBtn.disabled = false;
        });

});


 function simulateTask(value) {


    return new Promise((resolve, reject) => {
        let success = value;

        setTimeout(() => {
            if (success) {
                resolve("Task completed successfully");
            } else {
                reject("Task failed");
            }
        }, 2000);
    });

}





// function getUser() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve({ id: 1, name: "Tanishq" });
//         }, 1000);
//     });
// }



// async function user() {
//     return getUser();
// }


// async function showUser() {
//       try {
//        let object =  await user();
//         console.log(object.name);
//     } catch (e) {
//         console.log(e);
//     }
// }

// showUser();



