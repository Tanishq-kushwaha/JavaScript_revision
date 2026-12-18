// try {
//     console.log("Program started");

//     let result = JSON.parse('{"name":"Tanishq"}');

//     console.log(result);
// } catch (error) {
//     console.log("Something went wrong");
//     console.log(error.message);
// }finally{ 
//     console.log("Operation finished");
// }
// console.log("Program continues");






// function validateAge(age) {
//     if (age < 18) {
//         throw new Error("Age must be 18 or above");
//     }

//     return "Access granted";
// }

// try {
//     // console.log(validateAge(16));
//     console.log(validateAge(21));
// } catch (error) {
//     console.log(error.message);
// }


// Debugging with Breakpoints

// function calculateDiscount(price, discount) {
//     let discountAmount = price * discount / 100;
//     let finalPrice = price - discountAmount;

//     console.log("Discount:", discountAmount);
//     console.log("Final Price:", finalPrice);

//     return finalPrice;
// }

// calculateDiscount(1000, 20);




// Call Stack

// function startCalculation() {
//     calculateDiscount(1000, 20);
// }

// function calculateDiscount(price, discount) {
//     let discountAmount = price * discount / 100;
//     let finalPrice = price - discountAmount;

//     console.log(finalPrice);
// }

// startCalculation();


// Network tab


// fetch("https://rickandmortyapi.com/api/character/1")
//     .then(response => {
//         console.log(response.status);
//         return response.json();
//     })
//     .then(data => console.log(data))
//     .catch(error => console.log(error));




// Intentional Bug Challenge (Bug 1/5)


// function calculateTotal() {
//     const price = 500;
//     const discountAmount = 50;

//     const finalPrice = price - discountAmout; 

//     console.log(finalPrice);
// }

// calculateTotal();




// Bug 2/5

// function validateUsername(username) {
//     const name = username.trim();

//     console.log(name);
// }

// validateUsername(null);




// function validateUsername(username) {
//     if(username !== null && typeof username === "string"){
//     const name = username.trim();

//     console.log(name);
//     }else{
//         return "invalid input";
//     }
// }

// validateUsername(null);





// Bug 3/5 — Logic Error


// function checkAccess(age) {
//     if (age = 18) {
//         console.log("Access granted");
//     } else {
//         console.log("Access denied");
//     }
// }

// checkAccess(16);



// function checkAccess(age) {
//     if (age >= 18) {
//         console.log("Access granted");
//     } else {
//         console.log("Access denied");
//     }
// }

// checkAccess(16);



// Bug 4/5

// const button = document.querySelector("#showBtn");
// const meassage = document.querySelector("#message");


// button.addEventListener("click", () => {
//     meassage.textContent = "Hello!";
// });

// Bug 5/5 — Final Challenge


// fetch("https://rickandmortyapi.com/api/character/1")
//     .then(response => {
//         return response.json();
//     })
//     .then(data => {
//         console.log("Success:", data);
//     })
//     .catch(error => {
//         console.log("Error:", error.message);
//     });



fetch("https://rickandmortyapi.com/api/character/999999")
    .then(response => {
        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }
        return response.json();
    })
    .then(data => {
        console.log("Success:", data);
    })
    .catch(error => {
        console.log("Error:", error.message);
    });