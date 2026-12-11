const form = document.querySelector("#registerForm");
const username = document.querySelector("#username");

form.addEventListener("submit", (event) => {
    event.preventDefault();
    console.log("Form submitted");
    console.log(username.value);
});



function validateUsername(username) {
    username = username.trim();
    if (username === "") return false;
        return true;
}
