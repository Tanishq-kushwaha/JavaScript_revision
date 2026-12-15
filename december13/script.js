const startBtn = document.querySelector("#startBtn");
const status = document.querySelector("#status");

startBtn.addEventListener("click", () => {
    status.textContent = "Loading...";
});


async function simulateTask() {

    const fetchUserData = new Promise((resolve, reject) => {
        const success = true;

        setTimeout(() => {
            if (success) {
                resolve();
            } else {
                reject();
            }
        }, 2000);
    });

}


