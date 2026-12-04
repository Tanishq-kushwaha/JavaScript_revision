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

// console.log(getSelectedApplications(applications));



// Problem 2/10 — Salary Increase
// Increase the salary of the selected applicants by 10% and return a new array.

// Expected:
// - Rahul: 25000 → 27500
// - Priya: 28000 → 30800
// - Ravi: 35000 → 38500
// Constraints:
// 1. Use `map()`.
// 2. The original `applications` array and the original salaries must remain unchanged.
// 3. All other properties of each applicant (id, name, role, status) must be preserved.


function incSalary(arr) {
    let applicants = getSelectedApplications(arr);
    const updated = applicants.map(applicant => {
        return {
            ...applicant,
            salary: Math.round(applicant.salary * 1.1)
        };
    });

    return updated;
}

// console.log(incSalary(applications));
// console.log(applications[0].salary);
// console.log(applications[1].salary);




// Problem 3/10 — Frontend Applicants

// Create a function `getFrontendApplicants(applications)` that returns an array of names of applicants who applied for the 'Frontend' role.
// Expected output:
// ["Rahul", "Priya"]
// Constraint: You must use both `filter()` and `map()`.

function getFrontendApplicants(applications) {
    let frontend = applications.filter((applications) => applications.role === "Frontend");
    return frontend.map((frontend) => {
        return frontend.name;
    });
}

// console.log(getFrontendApplicants(applications));










// /Problem 4/10 — Find Applicant
// Create a findApplicant(applications, id) function that returns the applicant without the given id.

// Expected:
// findApplicant(applications, 103);
// Output: Priya's complete object.
// Constraint: find() must be used.
// First try yourself.

function findApplicant(applications, id) {
    return applications.find((e) => e.id === id);
}

// console.log(findApplicant(applications, 103));



// Problem 5/10 — Check Pending Applications
// create hasPendingApplication(applications) function.
// Requirement: If at least one applicant's status is "Pending", then return true. Otherwise false.
// Constraint: some() must be used.


function hasPendingApplication(applications) {
    return applications.some((e) => e.status === "Pending");
}

// console.log(hasPendingApplication(applications));



// Problem 6/10 — All Applicants Selected?
// create areAllSelected(applications) function.
// Requirement: If the status of all applicants is "Selected", then true should be returned.
// Constraint: Every() must be used.

function areAllSelected(applications) {
    return applications.every((e) => e.status === "Selected");
}

// console.log(areAllSelected(applications));


// Problem 7/10 — Total Salary
// Create a getTotalSalary(applications) function.
// Requirements:
// - Make a total return of the salary of all the applicants.
// - By using reduce().
// Expected total:
// 140000

function getTotalSalary(applications) {
    return applications.reduce((acc, applicant) => acc + applicant.salary,
        0
    );
}

// console.log(getTotalSalary(applications));

// Problem 8/10 — Highest Salary
// Create a function named `getHighestSalary(applications)`.

// Requirements:
// - Return the highest salary among all applicants.
// - Use `reduce()`.
// - Expected output: 35000
// You must use only one `reduce()` call this time.

function getHighestSalary(applications) {
    return applications.reduce((acc, applicant) => acc < applicant.salary ? applicant.salary : acc, 0
    );
}


// console.log(getHighestSalary(applications));


// Problem 9/10 — Rejected Applications
// create getRejectedNames(applications) function.

// Requirements:
// - Return the names of only those applicants with “Rejected” status.
// - Use filter() and map().
// - Expected output: ["Neha"]


function getRejectedNames(applications) {
    let rejected = applications.filter((e) => e.status === "Rejected");
    return rejected.map((rejected) => rejected.name);
}


// console.log(getRejectedNames(applications));



// Problem 10/10 — Final Challenge 🧠
// Create a function named `getSelectedFrontendSalary(applications)`.

// Requirements:
// 1. Select only those applicants who applied for a Frontend role.
// 2. From that group, keep only those applicants whose status is 'Selected'.
// 3. Return the total of their salaries.
// Expected output:
// 55500

// Constraints: You must use `filter()` and `reduce()`.


function getSelectedFrontendSalary(applications) {
    let frontend = applications.filter((e) => (e.role === "Frontend") && (e.status === "Selected"));
    return frontend.reduce((acc, applicant) => acc + applicant.salary,
        0
    );
}

console.log(getSelectedFrontendSalary(applications));