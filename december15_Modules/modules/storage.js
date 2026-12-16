//save tasks
export function saveTasks(tasks) {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// get tasks 
export function loadTasks() {
    const savedTask = localStorage.getItem("tasks");
    let savedTasks;
    try {
        const parsedTasks = JSON.parse(savedTask);
        return Array.isArray(parsedTasks) ? parsedTasks : [];
    } catch (e) {
        return [];
    }
}