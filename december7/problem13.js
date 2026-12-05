// Problem 13 — Update applicant status


const applications = [
    { id: 101, name: "Rahul", status: "Pending" },
    { id: 102, name: "Aman", status: "Selected" },
    { id: 103, name: "Priya", status: "Pending" }
];


// Task: Create an `updateStatus()` function that:
// 1. Accepts an `applications` array.
// 2. Sets the status to "Selected" for the applicant with an `id` of 101.
// 3. Keeps the other applicants unchanged.
// 4. Returns a new array.
// 5. Does not mutate the original `applications` array.
// Constraints: Must use `map()` and the spread operator.



function updateStatus(applications) {
    let approve = applications.map((e) => {
        if (e.id === 101) {
            let copy = { ...e };
            copy.status = "Selected";
            return copy;
        } else {
            return e;
        }
    })
    return approve;
}

// console.log(applications);
// console.log(updateStatus(applications));