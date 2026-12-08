const heading = document.querySelector("#title");
heading.textContent = "DOM Master";

console.log(heading.textContent);



// Dono paragraphs ko querySelectorAll() se select karo.
// Sirf second paragraph ka text "I am learning DOM" karo.
// Dono paragraphs ke updated text console mein print karo.


const para = document.querySelectorAll(".message");

para[1].textContent = "I am learning DOM";

console.log(para[0].textContent);
console.log(para[1].textContent);


// Step 5 — classList

// heading.classList.add("active");


// heading.classList.add("active");
// heading.classList.toggle("dark");
// heading.classList.toggle("dark");

// console.log(heading.classList.contains("active"));
// console.log(heading.classList.contains("dark"));

// Task: #title element ko select karo aur check karo ki usmein active class hai ya nahi. Agar nahi hai, toh add karo.

// if(!heading.classList.contains("active")){
//   heading.classList.add("active");
// }

// const link = document.querySelector("#link");

// console.log(link.getAttribute("href"));

// link.setAttribute("href", "www.google.com");

// console.log(link.getAttribute("href"));

// Next step — createElement()

