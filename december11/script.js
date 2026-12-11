const form = document.querySelector("#registerForm");
//username
const username = document.querySelector("#username");
const usernameError = document.querySelector("#usernameError");
//email 
const email = document.querySelector("#email");
const emailError = document.querySelector("#emailError");
//age
const age = document.querySelector("#age");
const ageError = document.querySelector("#ageError");




form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!validateUsername(username.value)) {
        usernameError.textContent = "invalid username";
        username.setAttribute("aria-invalid", "true");
    } else {
        usernameError.textContent = "";
        username.setAttribute("aria-invalid", "false")
    }

    if (!validateEmail(email.value)) {
        emailError.textContent = "invalid email";
        email.setAttribute("aria-invalid", "true");
    } else {
        emailError.textContent = ""
        email.setAttribute("aria-invalid", "false");
    }

    if(!validateAge(age.value)){
        ageError.textContent = "Age must be between 18 and 60";
        age.setAttribute("aria-invalid", "true");
    }else{
        ageError.textContent = "";
        age.setAttribute("aria-invalid", "false");
    }

    if (validateEmail(email.value) && validateUsername(username.value) && validateAge(age.value)) {
        console.log("Form submitted");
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


function validateAge(age) {
    const ageValue = Number(age);
    if (ageValue >= 18 && ageValue <= 60) {
        return true;
    } else {
        return false;
    }
}