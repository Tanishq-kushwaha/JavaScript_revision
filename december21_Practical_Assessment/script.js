const searchForm = document.querySelector("#searchForm");
const username = document.querySelector("#username");
const result = document.querySelector("#result");
const profileContainer = document.querySelector("#profileContainer");
const savedProfiles = document.querySelector("#savedProfiles");


searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const message = validateUsername(username.value);
    if (message) {
        result.textContent = message;
        return ;
    } else {
        result.textContent = "";
    }
});


function validateUsername(value) {
    value = value.trim();
    value = value.toLowerCase();
    if (value === "" ) {
        return null;
    }else{
          return value;
    }
}