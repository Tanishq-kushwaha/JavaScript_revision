// Project: Student Result Analyzer
// Difficulty: Beginner · Estimated time: 25–35 minutes

// You need to create a small program that analyzes a student's marks and attendance.

// Requirements:
// 1. Initially, store the marks and attendance as strings.
// 2. Convert them into numbers using `Number()`.
// 3. Determine whether the student has passed or failed:
// - Marks must be at least 33.
// - Attendance must be at least 75%.
// - Both conditions must be true.
// 4. Use a ternary operator to decide between "PASS" or "FAIL".
// 5. Assign a grade based on the marks:
// - 80 or above → A
// - 60–79 → B
// - 33–59 → C
// - Below 33 → F
// 6. Use `Boolean()` to print the truthiness of an empty array, an empty object, and an empty string.
// 7. Use `===` to verify that the converted marks are of the type 'number' (and not a string).
// Test cases
// Test your program using the following values:

// Test	Marks	Attendance
// 1	"85"	"90"
// 2	"65"	"80"
// 3	"30"	"90"
// 4	"90"	"60"

// Acceptance criteria
// - [ ] Correct PASS/FAIL result
// - [ ] Correct grade
// - [ ] Correct type conversion
// - [ ] All 3 truthiness results are correct
// - [ ] All 4 test cases pass successfully
// - [ ] You are able to explain your logic







// let result = marks >= 33 && attendance >= 75 ? "PASS" : "Fail";
// console.log(result);

// function grade(marks) {
//     if (marks >= 80) return "A";
//     if (marks >= 60) return "B";
//     if (marks >= 33) return "C";
//     if (marks < 33) return "F";
// }

// console.log(grade(marks));



function data(marks, attendance) {

    marks = Number(marks);
    attendance = Number(attendance);
    if (Number.isNaN(marks) || Number.isNaN(attendance)) {
        return "invalid input";
    }
    
    console.log(typeof marks === "number");
    console.log(typeof attendance === "number");

    let result = marks >= 33 && attendance >= 75 ? "PASS" : "FAIL";
    function grade(marks) {
        if (marks >= 80) return "A";
        if (marks >= 60) return "B";
        if (marks >= 33) return "C";
        return "F";
    }
    return { status: result, grade: grade(marks) };
}

console.log(data("85", "90"));
console.log(data("65", "80"));
console.log(data("30", "90"));
console.log(data("90", "60")); //because there marks are 80+ that was the reason return "A", but attendance are short there was he fall.

console.log(data("hello", "90"));

console.log(Boolean([])); // true
console.log(Boolean({})); // true
console.log(Boolean("")); // false




