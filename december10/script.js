// const parent = document.querySelector("#parent");
// const child = document.querySelector("#child");

// parent.addEventListener("click", (event) => {
//     console.log("Parent clicked");
//     console.log("Target:", event.target);
//     console.log("Current Target:", event.currentTarget);
// });

// child.addEventListener("click", (event) => {
//     console.log("Child clicked");
//     console.log("Target:", event.target);
//     console.log("Current Target:", event.currentTarget);
// });








const input = document.querySelector("#taskInput");
const btn = document.querySelector("#addBtn");
const tasks = document.querySelector("#tasks");

btn.addEventListener("click", () => {
    let task = input.value;
    addTask(task);
    input.value = "";
});


function addTask(task) {
    task = task.trim();
    if (task === "") return alert("Please enter a task");
    let list = document.createElement("li");
    let removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove Task";
    list.textContent = task;
    tasks.appendChild(list);
    list.appendChild(removeBtn);
}

tasks.addEventListener("click", (event) => {
    if (event.target.tagName === "BUTTON") {
        event.target.parentElement.remove();
        console.log("remove btn clicked!");
    }
})


const link = document.querySelector("#googleLink");

link.addEventListener("click", (event) => {
    event.preventDefault(); //restrict default behavior
    console.log("Link clicked");
});

