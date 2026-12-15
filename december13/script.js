const startBtn = document.querySelector("#startBtn");
const status = document.querySelector("#status");

startBtn.addEventListener("click", () => {
    status.textContent = "Loading...";
    startBtn.disabled = true;


    simulateTask()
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


async function simulateTask() {


    return new Promise((resolve, reject) => {
        const success = true;

        setTimeout(() => {
            if (success) {
                resolve("Task completed successfully");
            } else {
                reject("Task failed");
            }
        }, 2000);
    });

}


