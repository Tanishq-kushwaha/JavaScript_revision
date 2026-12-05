// Problem 14 — Independent challenge


const applications = [
    { id: 101, name: "Rahul", role: "Frontend", status: "Pending" },
    { id: 102, name: "Aman", role: "Backend", status: "Selected" },
    { id: 103, name: "Priya", role: "Frontend", status: "Pending" },
    { id: 104, name: "Neha", role: "UI Designer", status: "Rejected" }
];



// Task: Create an `updateRole()` function:
// 1. Change the role of all applicants whose role is "Frontend" to "Full Stack Developer".
// 2. Keep the other applicants unchanged.
// 3. Do not mutate the original array or objects.
// 4. Return the updated array.

function updateRole(applications) {
    const updated = applications.map((e) => {
        if (e.role === "Frontend") {
            let copy = { ...e };
            copy.role = "Full Stack Developer";
            return copy;
        } else {
            return e;
        }
    });
    return updated;
}

// console.log(applications);
// console.log(updateRole(applications));