

export function renderTasks(tasks) {
    const lists = document.querySelector("#tasks");
    lists.textContent = "";
    tasks.forEach(task => {
    const list = document.createElement('li');
    list.textContent = task;
    lists.appendChild(list); 
    }); 
}