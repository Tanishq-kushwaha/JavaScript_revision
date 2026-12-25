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

type ApplicationStatus = "Applied" | "Interview" | "Rejected" | "Selected";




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




// type JobApplication = {
//     role: string;
//     company: Company;
// };


// Practical application

// const application1: JobApplication = {
//     role: "Frontend Developer",
//     company : {
//         id: 303,
//         name: "google",
//         location: "Bangalore"
//     }
// }


type Contact = {
    name: string,
    email: string,
    phone?: string
}

type JobApplication = {
    readonly id: number,
    role: string,
    status: ApplicationStatus,
    company: Company,
    contact?: Contact,
}

const application: JobApplication = {
    id: 345,
    role: "dev ops",
    status: "Applied",
    company: {
        id: 404,
        name: "infosis",
        location: "Californa",
    }
}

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



function calculateExperience(years: number, months: number): number {
    return years + months;
}

calculateExperience(2, 6);    // 8
// calculateExperience("2", 6);  // TypeScript error



// Function Type (Callback)

function applyBonus(
    salary: number,
    bonusCalculator: (num: number) => number
): number {
    return bonusCalculator(salary);
}

// console.log(applyBonus(20000, amount => amount + 5000));//25000
// console.log(applyBonus(20000, amount => amount * 1.1));//22000


// Union Types + Literal Types

type ExpectedSalary = number | "Negotiable";

const salary1: ExpectedSalary = 45000;
const salary2: ExpectedSalary = "Negotiable";
// const salary3:ExpectedSalary = "Flexible" ;// error


// typeof Narrowing


function formatSalary(salary: ExpectedSalary): string {
    if (typeof salary === "number") {
        return `Expected:${salary}`;
    }

    return "Salary is negotiable";
}

// console.log(formatSalary(45000));
// "Expected: ₹45000"

// console.log(formatSalary("Negotiable"));
// "Salary is negotiable"


// Discriminated Unions

type ApplicationState =
    | {
        status: "Applied";
        appliedAt: string;
    }
    | {
        status: "Interview";
        interviewDate: string;
    }
    | {
        status: "Rejected";
        reason: string;
    };

let state1: ApplicationState = {
    status: "Applied",
    appliedAt: "2026-12-25",
};


let state2: ApplicationState = {
    status: "Interview",
    interviewDate: "2026-12-28",
}

let status3: ApplicationState = {
    status: "Rejected",
    reason: "Position filled",
}

console.log(state1.status);//valid
// console.log(state2.reason);//error



// Narrowing inside functions


function describeState(state: ApplicationState): string {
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

function getApplicationMessage(status: ApplicationStatus): string {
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