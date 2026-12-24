// Object Type vs Interface

// type Company = {
//     name: string;
//     location: string;
// };

// Object structure using interface:

// interface Company {
//     name: string;
//     location: string;
// }

// type Student = {
//     name: string;
//     age: number;
//     isEnrolled: boolean;
// }

// type ApplicationStatus = "Applied" | "Interview" | "Rejected" |"Selected";



// let currentStatus : ApplicationStatus = "Interview";//valid
// let  currentStatus : ApplicationStatus = "Pending";//eroor




// Optional Properties

type Company = {
    readonly id: number;
    name: string;
    location: string;
    website?: string;
};

// const company1: Company = {
//     id: 101,
//     name: "Google",
//     location: "Bangalore"
// };

// const company2: Company = {
//     id: 202,
//     name: "Microsoft",
//     location: "Hyderabad",
//     website: "https://microsoft.com"
// };

// company1.id = 304;// error


// type JobApplication = {
//     role: string;
// company: {
//         name: string;
//         location: string;
//     }
// }




type JobApplication = {
    role: string;
    company: Company;
};


// Practical application

const application1: JobApplication = {
    role: "Frontend Developer",
    company : {
        id: 303,
        name: "google",
        location: "Bangalore"
    }
}
