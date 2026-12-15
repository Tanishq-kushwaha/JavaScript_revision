const searchInput = document.querySelector("#searchInput");
const searchBtn = document.querySelector("#searchBtn");
const status = document.querySelector("#status");
const userList = document.querySelector("#userList");



const url = "https://rickandmortyapi.com/api/character";

status.textContent = "Loding...."

fetch(url)
    .then((response) => {
        if (!response.ok) throw new Error(`HTTP Error : ${response.status}`);
        // console.log(response);
        return response.json();
    })
    .then((result) => {
        console.log(result);

        for(let i = 0; i< result.results.length; i++ ){
            let name = result.results[i].name;
            let li = document.createElement('li');
            li.textContent = name;
            userList.appendChild(li);
        }
    })
    .catch((error) => {
        // console.log("Error", error.message);
        status.textContent = `Error : ${error.message}`;
    });


