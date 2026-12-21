const searchForm = document.querySelector("#searchForm");
const username = document.querySelector("#username");
const result = document.querySelector("#result");
const profileContainer = document.querySelector("#profileContainer");
const savedProfiles = document.querySelector("#savedProfiles");


searchForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const normalizedUsername = validateUsername(username.value);
    if (normalizedUsername === null) {
        result.textContent = error.message;
        return;
    } else {
        result.textContent = "";
        // console.log(normalizedUsername);
         let availableData = await fetchProfile(normalizedUsername);
         console.log(availableData);
       
    }
});


async function fetchProfile(normalizedUsername) {
    const url = `${"https://api.github.com/users/"}${normalizedUsername}`;
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }
        const result = await response.json();
        return result;
    } catch (error) {
        console.error(error.message);
        return null;
    }
}


function validateUsername(value) {
    value = value.trim();
    value = value.toLowerCase();
    if (value === "") {
        return null;
    } else {
        return value;
    }
}


