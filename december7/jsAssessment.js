// Qs1 ka answer     15, string , 1510             
// answer no2 agar re assign karna ho to let and var ka use karenge kyunki const reassign rokta hai                                                     
//answer no3 52, 3, true, false, true, false                       
// answer no4 modulo remnder ke liye use hota hai isley 2 milega  

//answer5 

// function getGrade(marks) {
//     if (marks < 0 || marks > 100) {
//         return "Invalid";
//     } else {
//         if (marks >= 90) return "A";
//         else if (marks >= 75) return "B";
//         else if (marks >= 50) return "C";
//         else if (marks >= 0) return "F"
//     }
// }


// answerno 6
// function sumEven(n) {
//     let sum = 0;
//     for (let i = 0; i <= n; i++){
//         if(i % 2 === 0){
//             sum += i;
//         }
//     }
//     return sum;
// }    
// answerNo7 
// function calculateDiscount(price, discountPercent) {
//     let discount = price * discountPercent / 100;
//     return price - discount;
// }


// answer no8
// const salaries = [12000, 25000, 18000, 30000, 15000];

// function getSalaryReport(salaries) {
//     let getSalary = salaries.filter((salary) => {
//         return salary > 18000;
//     });
//     let incriment = getSalary.map((salary) => {
//         return salary * 11 / 10;
//     });
//     let total = incriment.reduce((acc, dec) => acc + dec);
//     return {
//         Filtered : getSalary,
//         updatedSalaries: incriment,
//         totalSalary: total
//     } 
// }

// console.log(getSalaryReport(salaries));
