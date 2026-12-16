import { validateTask } from "./modules/validation.js";
import { saveTasks, loadTasks } from "./modules/storage.js";
import { renderTasks } from "./modules/ui.js";

const inputTask = document.querySelector("#taskInput");
const inputBtn = document.querySelector("#addBtn");
const taskItem = document.querySelector("#tasks");


let tasks = loadTasks();
renderTasks(tasks);