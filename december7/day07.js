let jobApplicant = {
    name: "Rahul",
    role: "Frontend Developer",
    experience: 1,
    status: "Pending"
}

// console.log(jobApplicant.name);
// console.log(jobApplicant["status"]);


let key = "role";
console.log(jobApplicant[key]);
console.log(jobApplicant.key);


jobApplicant.status = "Selected";

console.log(jobApplicant.status);
