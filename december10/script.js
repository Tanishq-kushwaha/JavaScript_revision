

const input = document.querySelector("#taskInput");
const btn = document.querySelector("#addBtn");
const lists = document.querySelector("#tasks");

btn.addEventListener("click", () => {
    let task = input.value;
    addTask(task);
    input.value = "";
});

btn.addEventListener("click", (event) => {
    console.log(event.type);
    console.log(event.target);
});


function addTask(task) {
    task = task.trim();
    if (task === "") return alert("Please enter a task");
    let list = document.createElement("li");
    let removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove Task";
    list.textContent = task;
    lists.appendChild(list);
    list.appendChild(removeBtn);

    removeBtn.addEventListener("click", () => {
        list.remove();
    });
}
