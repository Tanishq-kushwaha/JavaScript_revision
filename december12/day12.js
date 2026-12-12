const task = {
    id: 1,
    title: "Learn JavaScript",
    completed: false
};

const data = JSON.stringify(task);

console.log(typeof task);
console.log(typeof data);
console.log(data);
// console.log(task);


const restoredTask = JSON.parse(data);

console.log(restoredTask);
console.log(typeof restoredTask);
console.log(restoredTask.title);