const searchForm = document.querySelector("#searchForm");
const username = document.querySelector("#username");
const result = document.querySelector("#result");
const profileContainer = document.querySelector("#profileContainer");
const savedProfiles = document.querySelector("#savedProfiles");


searchForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const normalizedUsername = validateUsername(username.value);
    profileContainer.replaceChildren();
    if (normalizedUsername === null) {
        result.textContent = "Please enter a GitHub username";
        return;
    } else {
        result.textContent = "";
        // console.log(normalizedUsername);
        result.textContent = "Loading profile...";
        let availableData = await fetchProfile(normalizedUsername);
        if (availableData === null) {
            result.textContent = "Profile not found or network error";
            return;
        } else {
            // console.log(availableData);
            result.textContent = "";
            renderProfile(availableData);
        }
    }
});

function renderProfile(profile) {
    profileContainer.replaceChildren();
    // creating
    let image = document.createElement("img");
    let name = document.createElement("h3");
    let fullName = document.createElement("h3");
    let repo = document.createElement("h3");
    let link = document.createElement("a");
    let btn = document.createElement("button");

    //image
    image.setAttribute("src", profile.avatar_url);
    image.setAttribute("alt", `${profile.name || "User"}'s avatar`);
    //link
    link.setAttribute("href", profile.html_url);
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noopener noreferrer");


    btn.textContent = "Save Profile";
    name.textContent = profile.login;

    if (profile.name === null) {
        fullName.textContent = "Not provided";
    } else {
        fullName.textContent = profile.name;
    }

    link.textContent = "View GitHub Profile";
    repo.textContent = profile.public_repos;
    // adding
    profileContainer.append(link);
    profileContainer.append(image);
    profileContainer.append(name);
    profileContainer.append(fullName);
    profileContainer.append(`Public Repositories:`, repo);
    profileContainer.append(btn);

    btn.addEventListener("click", () => {
        // console.log(profile.login);
        const savedProfile = {
            login: profile.login,
            avatar_url: profile.avatar_url,
            html_url: profile.html_url,
            name: profile.name,
            public_repos: profile.public_repos
        }
        // console.log(savedProfile);
        const alreadyExists = profiles.some(
            (item) => item.login.toLowerCase() === savedProfile.login.toLowerCase()
        );


        if (alreadyExists) {
            alert("Already saved");
        } else {
            profiles.push(savedProfile);
            saveProfiles();
            console.log(profiles);
            renderSavedProfiles(profiles);
        }

    })

}

// save profile array
// let profiles = [];
let profiles = loadProfiles();
renderSavedProfiles();


// rendering 
function renderSavedProfiles() {
    savedProfiles.replaceChildren();
    profiles.forEach((profile, index) => {
        const card = document.createElement("div");
        const title = document.createElement("h4");
        const img = document.createElement("img");
        const removeBtn = document.createElement("button");

        removeBtn.addEventListener("click", () => {
            profiles = profiles.filter(
                (item) => item.login.toLowerCase() !== profile.login.toLowerCase()
            );
            saveProfiles();
            renderSavedProfiles();
        })

        title.textContent = `${index + 1}. ${profile.login}`;
        img.setAttribute("src", profile.avatar_url);
        img.setAttribute("alt", profile.login);
        removeBtn.textContent = "Remove"

        card.append(img, title, removeBtn);
        savedProfiles.append(card);
    });
}


// saving profiles in local storage
function saveProfiles() {
    localStorage.setItem("profiles", JSON.stringify(profiles));
}

// rendering profiles from local storage 
function loadProfiles() {
    let data = localStorage.getItem("profiles");
    if (data === null) {
        return [];
    } else {
        try {
            data = JSON.parse(data);
            if (Array.isArray(data)) {
                 return data;
            } else {
                return [];
            }
        } catch (e) {
            return [];
        }
    }
}


// API  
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

// Validation
function validateUsername(value) {
    value = value.trim();
    value = value.toLowerCase();
    if (value === "") {
        return null;
    } else {
        return value;
    }
}


