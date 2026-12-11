const form = document.querySelector("#registerForm");
const username = document.querySelector("#username");
const email = document.querySelector("#email");
const emailError = document.querySelector("#emailError");
const usernameError = document.querySelector("#usernameError");



form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (validateEmail(email.value) && validateUsername(username.value)) {
        console.log("Form submitted");
        usernameError.textContent = ""; 
    }
    else {
        if (!validateUsername(username.value)) {
            usernameError.textContent = "invalid email";
        } else {
             usernameError.textContent = "";
        }
    }
});



function validateUsername(username) {
    username = username.trim();
    if (username === "" || username.length < 3 || username.length > 15) {
        return false;
    }
    return true;
}


function validateEmail(email) {
    const parts = email.split("@");
    if (parts.length !== 2 || parts[0] === "" || parts[1] === "" || /\s/.test(email)) {
        return false;
    }
    else {
        return true;
    }
}