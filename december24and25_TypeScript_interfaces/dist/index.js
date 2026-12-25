"use strict";
// Object Type vs Interface
Object.defineProperty(exports, "__esModule", { value: true });
const application = {
    id: 345,
    role: "dev ops",
    status: "Applied",
    company: {
        id: 404,
        name: "infosis",
        location: "Californa",
    }
};
// const application2 : JobApplication = {
//     id: 345,
//     role: "dev ops",
//     status: "pending",// yahaan error ayega 
//     company: {
//          id: 404,
//          name: "infosis",
//         location: "Californa",
//     }
// }
// application.id = 999;
// Day 25 — Step 1: Function Parameters & Return Types
function calculateExperience(years, months) {
    return years + months;
}
calculateExperience(2, 6); // 8
// calculateExperience("2", 6);  // TypeScript error
// Function Type (Callback)
function applyBonus(salary, bonusCalculator) {
    return bonusCalculator(salary);
}
const salary1 = 45000;
const salary2 = "Negotiable";
// const salary3:ExpectedSalary = "Flexible" ;// error
function formatSalary(salary) {
    if (typeof salary === "number") {
        return `Expected:${salary}`;
    }
    return "Salary is negotiable";
}
console.log(formatSalary(45000));
// "Expected: ₹45000"
console.log(formatSalary("Negotiable"));
// "Salary is negotiable"
//# sourceMappingURL=index.js.map