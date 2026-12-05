let jobApplicant = {
    name: "Rahul",
    role: "Frontend Developer",
    experience: 1,
    status: "Pending"
}

// console.log(jobApplicant.name);
// console.log(jobApplicant["status"]);


// let key = "role";
// console.log(jobApplicant[key]);
// console.log(jobApplicant.key);


// jobApplicant.status = "Selected";

// console.log(jobApplicant.status);



// Problem 4 — Nested Objects
// Ab object ke andar ek aur object rakhenge.

// Example:

const student1 = {
    name: "Rahul",
    course: {
        name: "Diploma IT",
        semester: 3
    }
};


// Tumhara task:
// 1. Student ka naam print karo.
// 2. Course ka naam print karo.
// 3. Semester print karo.

// console.log(student.name);
// console.log(student.course.name);
// console.log(student.course.semester);


// Problem 5 — Nested object update
// Ab isi student object mein:
// - course.semester ko 4 karo.
// - course.name ko "Computer Science" karo.
// - Dono updated values print karo.
// Condition: Existing object ko update karna hai, naya object nahi banana

// student.course.semester = 4;
// student.course.name = "Computer Science";
// console.log(student.course.name);
// console.log(student.course.semester);


// Problem 6
// Is object se name aur role ko destructuring karke alag variables mein extract karo:


const applicant = {
    name: "Aman",
    role: "Backend Developer",
    experience: 2
};

// Phir dono variables print karo.

// const {name, role} = applicant;

// console.log(name);
// console.log(role);


// Problem 7 — Renaming during destructuring

const { name: applicantName, role } = applicant;

// console.log(applicantName);


const original = {
    name: "Rahul",
    skills: {
        primary: "JavaScript"
    }
};

const copy = { ...original };

copy.name = "Aman";
copy.skills.primary = "Python";


copy.skills = {
    primary: "Java"
};


// console.log(original.name);
// console.log(original.skills.primary);  

const employee = {
    name: "Rahul",
    role: "Frontend Developer",
    experience: 2,
    salary: 30000
};


const { name, ...details } = employee;

// console.log(name);
// console.log(details);

// Problem 11 — Predict first

const student2 = {
    name: "Aman",
    course: {
        name: "Diploma IT"
    }
};

// console.log(student2.course?.name);
// console.log(student2.address?.city);


// Problem 12 — Important edge case


// Problem 12 — Important edge case
// Predict karo:
const student = {
    name: "Aman",
    address: null
};

// console.log(student.address?.city);
// console.log(student.address.city);


