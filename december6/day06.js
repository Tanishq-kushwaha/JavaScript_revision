// Problem 1/10 — Selected Applications


const applications = [
    { id: 101, name: "Rahul", role: "Frontend", status: "Selected", salary: 25000 },
    { id: 102, name: "Aman", role: "Backend", status: "Pending", salary: 30000 },
    { id: 103, name: "Priya", role: "Frontend", status: "Selected", salary: 28000 },
    { id: 104, name: "Neha", role: "UI Designer", status: "Rejected", salary: 22000 },
    { id: 105, name: "Ravi", role: "Backend", status: "Selected", salary: 35000 }
];


// Task: Create a function `getSelectedApplications(applications)` that returns a new array containing only the selected applicants.

// Constraints:
// - Do not use loops manually.
// - Use `filter()`.
// - The original array must remain unchanged.

function getSelectedApplications(applications) {
    return applications.filter((application) => application.status === "Selected");
}

console.log(getSelectedApplications(applications));