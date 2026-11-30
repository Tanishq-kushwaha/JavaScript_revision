// Problem-solving challenge                                                                                                  
// Ek shopping website ka discount system hai
// - Purchase amount ₹5,000 ya above → 20 % discount.
// - Purchase amount ₹3,000 ya above → 10 % discount.
// - Purchase amount ₹1,000 ya above → 5 % discount.
// - Otherwise → No discount.


// let amount = 4000;

// if (amount >= 5000) {
//     console.log("20% discount");
// } else if (amount >= 3000) {
//     console.log("10% discount");
// } else if (amount >= 1000) {
//     console.log("5% discount");
// } else {
//     console.log("No discount");
// }

// Tumhara challenge
// Ek website login system imagine karo.

// // Rules:
// // 1. Agar isRegistered false hai → "Please register".
// // 2. Agar registered hai, tab password check karo.
// // 3. Password correct hai → "Login successful".
// // 4. Password incorrect hai → "Wrong password".




// function userLogin(isRegistered, passwordCorrect) {
//     if (isRegistered) {
//         if (passwordCorrect) {
//             return "Login successful";
//         } else {
//             return "Wrong password";
//         }
//     } else {
//         return "Please register";
//     }
// }

// userLogin(true, false);



// Next concept: Early Returns

function login(isRegistered, passwordCorrect) {
    if (!isRegistered) return "Please register";
    if (!passwordCorrect) return "Wrong password";
    return "Login successful";
}



// Day 03 — Ab final project
// Ab tumhe ek Marks-to-Grade Program banana hai.

// Requirements:
// 1. Function getGrade(marks) banao.
// 2. Empty input aur non-numeric input reject karo.
// 3. Marks sirf 0–100 ke beech valid hon.
// 4. Grading rules:
//    - 80–100 → A
//    - 60–79 → B
//    - 33–59 → C
//    - 0–32 → F
// 5. Invalid input par "Invalid Marks" return karo.
// Boundary tests: -1, 0, 32, 33, 59, 60, 79, 80, 100, 101, "", "hello".

function getGrade(marks) {
    if (marks === null || marks === undefined || String(marks).trim() === "") return "Rejected";
    marks = Number(marks);
    if (Number.isNaN(marks)) return "only Numeric values are allow";
    if (marks < 0 || marks > 100) return "Invalid Marks";
    if (marks >= 80) return "A";
    if (marks >= 60) return "B";
    if (marks >= 33) return "C";
    return "F";
}



console.log(getGrade(85));
console.log(getGrade("hello"));
console.log(getGrade("   "));
console.log(getGrade(true));