// Problem 15 — Delete a property immutably

const applicant = {
    id: 101,
    name: "Rahul",
    role: "Frontend",
    status: "Pending"
};

// Task:
// 1. Create a function named `removeStatus()`.
// 2. Return a new object that does not contain the `status` property.
// 3. The original `applicant` object should remain unchanged.


function removeStatus(applicant){
     const {status, ...update} = applicant;
     return update;
}

console.log(applicant)
console.log(removeStatus(applicant));