// const heading = document.querySelector("#title");
// heading.textContent = "DOM Master";

// console.log(heading.textContent);



// Dono paragraphs ko querySelectorAll() se select karo.
// Sirf second paragraph ka text "I am learning DOM" karo.
// Dono paragraphs ke updated text console mein print karo.


// const para = document.querySelectorAll(".message");

// para[1].textContent = "I am learning DOM";

// console.log(para[0].textContent);
// console.log(para[1].textContent);


// Step 5 — classList

// heading.classList.add("active");


// heading.classList.add("active");
// heading.classList.toggle("dark");
// heading.classList.toggle("dark");

// console.log(heading.classList.contains("active"));
// console.log(heading.classList.contains("dark"));

// Task: #title element ko select karo aur check karo ki usmein active class hai ya nahi. Agar nahi hai, toh add karo.

// if(!heading.classList.contains("active")){
//   heading.classList.add("active");
// }

// const link = document.querySelector("#link");

// console.log(link.getAttribute("href"));

// link.setAttribute("href", "www.google.com");

// console.log(link.getAttribute("href"));

// Next step — createElement()

// const newPara = document.createElement("p");
// newPara.textContent = "Hello DOM";

// document.body.append(newPara);


// Task: JavaScript se ek <h2> element create karo, uska text "My Projects" set karo aur container ke andar append karo.

// const h2 = document.createElement("h2");
// const parentDiv = document.querySelector("#container");

// h2.textContent = "My Projects";

// parentDiv.appendChild(h2);

// Next challenge: remove()
// HTML:
// <ul id="tasks">
//     <li>Learn JavaScript</li>
//     <li>Practice DOM</li>
//     <li>Build Projects</li>
// </ul>


// Task: JavaScript se sirf "Practice DOM" wala <li> remove karo.
// const list = document.querySelectorAll("li");

// list[1].remove();

// console.log(list[1]);

// console.log(document.querySelectorAll("li").length);
// console.log(list.length);


// Dynamic list rendering
// Ab hum ek chhota practical task banayenge:

// JavaScript array:
// const tasks = ["Learn JS", "Practice DOM", "Build Project"];
// let lists = document.querySelector("#tasks")

// Goal: Is array ke har item ko automatically <li> bana kar <ul> ke andar render karna.

// for(let i = 0; i < tasks.length; i++){
//     let list = document.createElement("li");
//     list.textContent = tasks[i];
//     lists.appendChild(list);
// }

// Day 09 — Final acceptance challenge

// HTML:
// <input id="taskInput" type="text" placeholder="Enter task">
// <button id="addBtn">Add Task</button>

// <ul id="tasks"></ul>


// Requirements:
// 1. Input se task ka text lena.
// 2. Naya <li> create karna.
// 3. Input ka text usmein set karna.
// 4. <ul> mein append karna.
// 5. Har task ke saath ek Remove button ho, jo sirf us task ko remove kare.
// 6. Page reload nahi hona chahiye.



const input = document.querySelector("#taskInput");
const btn = document.querySelector("#addBtn");
const lists = document.querySelector("#tasks");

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
    lists.appendChild(list);
    list.appendChild(removeBtn);

    removeBtn.addEventListener("click", () => {
        list.remove();
    });
}
