const parent = document.querySelector("#parent");
const child = document.querySelector("#child");

parent.addEventListener("click", (event) => {
    console.log("Parent clicked");
    console.log("Target:", event.target);
    console.log("Current Target:", event.currentTarget);
});

child.addEventListener("click", (event) => {
    console.log("Child clicked");
    console.log("Target:", event.target);
    console.log("Current Target:", event.currentTarget);
});