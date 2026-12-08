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


heading.classList.add("active");
heading.classList.toggle("dark");
heading.classList.toggle("dark");

console.log(heading.classList.contains("active"));
console.log(heading.classList.contains("dark"));