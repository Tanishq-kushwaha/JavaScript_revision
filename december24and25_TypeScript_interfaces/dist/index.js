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
console.log(applyBonus(20000, amount => amount + 5000));
console.log(applyBonus(20000, amount => amount * 1.1));
//# sourceMappingURL=index.js.map