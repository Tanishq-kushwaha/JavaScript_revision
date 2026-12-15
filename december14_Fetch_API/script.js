const searchInput = document.querySelector("#searchInput");
const searchBtn = document.querySelector("#searchBtn");
const status = document.querySelector("#status");
const userList = document.querySelector("#userList");



const url = "https://rickandmortyapi.com/api/character";

status.textContent = "Loding...."



function search() {
    let input = searchInput.value.trim();
    input = encodeURIComponent(input);
    console.log(`https://rickandmortyapi.com/api/character/?name=${input}`)
}

function fetchCharacters(url) {
    fetch(url)
        .then((response) => {
            if (!response.ok) throw new Error(`HTTP Error : ${response.status}`);
            // console.log(response);
            return response.json();
        })
        .then((result) => {
            console.log(result);
            if (result.results.length === 0) {
                status.textContent = "No characters found";
            } else {
                for (let i = 0; i < result.results.length; i++) {
                    let name = result.results[i].name;
                    let li = document.createElement('li');
                    li.textContent = name;
                    userList.appendChild(li);
                }
                status.textContent = "Characters loaded successfully!";
            }
        })
        .catch((error) => {
            // console.log("Error", error.message);
            status.textContent = `Error : ${error.message}`;
        });
}

searchBtn.addEventListener("click", (event) => {
    search();
});
