const form = document.querySelector("#registerForm");
const username = document.querySelector("#username");
const email = document.querySelector("#email");
const emailError = document.querySelector("#emailError");
const usernameError = document.querySelector("#usernameError");

usernameError.textContent = "";

form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (validateEmail(email.value) && validateUsername(username.value)) {
        console.log("Form submitted");
        console.log(username.value);
        console.log(email.value);
    }
    else {
        console.log("invalid email or username!");
    }
});



function validateUsername(username) {
    username = username.trim();
    if (username === "" || username.length < 3 || username.length > 15) {
        usernameError.textContent = "Invalid username";
        return false;
    }
    usernameError.textContent = "";
    return true;
}


function validateEmail(email) {
    const parts = email.split("@");
    if (parts.length !== 2 || parts[0] === "" || parts[1] === "" || /\s/.test(email)) {
        emailError.textContent = "invalid Email";
        return false;
    }
    else {
        emailError.textContent = "";
        return true;
    }
}