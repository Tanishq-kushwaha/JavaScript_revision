
const input = document.querySelector("#taskInput");
const btn = document.querySelector("#addBtn");
const lists = document.querySelector("#tasks");


let tasks = [];

btn.addEventListener("click", () => {
    let task = input.value;
    addTask(task);
    input.value = "";
});


function addTask(task) {
    task = task.trim();
    if (task === "") return alert("Please enter a task");

    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));

    let list = document.createElement("li");
    let removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove Task";
    list.textContent = task;
    lists.appendChild(list);
    list.appendChild(removeBtn);

    removeBtn.addEventListener("click", () => {
        const index = tasks.indexOf(task);
        if (index === -1) {
            return "This task is not availabale.";
        } else {
            list.remove();
            tasks.splice(index, 1);
            localStorage.setItem("tasks", JSON.stringify(tasks));
        }
    });
}
