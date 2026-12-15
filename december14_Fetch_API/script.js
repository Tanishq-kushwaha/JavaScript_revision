const searchInput = document.querySelector("#searchInput");
const searchBtn = document.querySelector("#searchBtn");
const status = document.querySelector("#status");
const userList = document.querySelector("#userList");



const url = "https://rickandmortyapi.com/api/character";

fetch(url)
    .then((response) => {
        if(response.ok === false){
            throw new Error("Something went wrong");
        }
        console.log(response);
        return response.json();
    })
    .then((result) => {
      console.log(result);
    })
    .catch((error) => {
        console.log("Error", error.message);
    });