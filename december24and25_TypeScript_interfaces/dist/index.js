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
// typeof Narrowing
function formatSalary(salary) {
    if (typeof salary === "number") {
        return `Expected:${salary}`;
    }
    return "Salary is negotiable";
}
let state1 = {
    status: "Applied",
    appliedAt: "2026-12-25",
};
let state2 = {
    status: "Interview",
    interviewDate: "2026-12-28",
};
let status3 = {
    status: "Rejected",
    reason: "Position filled",
};
console.log(state1.status); //valid
// console.log(state2.reason);//error
// Narrowing inside functions
function describeState(state) {
    if (state.status === "Interview") {
        return `Interview on: ${state.interviewDate}`;
    }
    if (state.status === "Rejected") {
        return `Rejected:${state.reason}`;
    }
    return `Applied on: ${state.appliedAt}`;
}
// console.log(describeState(state1));
// Applied on: 2026-12-25
// console.log(describeState(state2));
// Interview on: 2026-12-28
// console.log(describeState(status3));
// Rejected: Position 
// Independent problem-solving checkpoint
function getApplicationMessage(status) {
    switch (status) {
        case "Applied":
            return "Application submitted";
        case "Interview":
            return "Interview scheduled";
        case "Rejected":
            return "Application rejected";
        case "Selected":
            return "Congratulations, selected!";
    }
}
console.log(getApplicationMessage("Applied"));
console.log(getApplicationMessage("Selected"));
// console.log(getApplicationMessage("Pending")); // Expected TypeScript error
//# sourceMappingURL=index.js.map