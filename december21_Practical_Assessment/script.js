const searchForm = document.querySelector("#searchForm");
const username = document.querySelector("#username");
const result = document.querySelector("#result");
const profileContainer = document.querySelector("#profileContainer");
const savedProfiles = document.querySelector("#savedProfiles");


searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const message = valid(username.value);
    if (message) {
        result.textContent = message;
    } else {
        result.textContent = "";
    }
});


function valid(value) {
    value = value.trim();
    if (value === "") {
        return "Please enter a GitHub username"
    };
}