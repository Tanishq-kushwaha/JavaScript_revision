import { validateTask } from "./modules/validation.js";
import { saveTasks, loadTasks } from "./modules/storage.js";
import { renderTasks } from "./modules/ui.js";

const inputTask = document.querySelector("#taskInput");
const inputBtn = document.querySelector("#addBtn");



let tasks = loadTasks();
renderTasks(tasks);
// input button listener
inputBtn.addEventListener("click", () => {
    let task = inputTask.value;
    let valid = validateTask(task);
    if (valid === true) {
        task =  task.trim();
        tasks.push(task);
         saveTasks(tasks);
        renderTasks(tasks);
        inputTask.value = "";
    }
})