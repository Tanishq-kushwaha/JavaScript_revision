
class Application {
    constructor(company, role) {
        this.company = company;
        this.role = role;
    }
    isValid() {
        if (typeof this.company !== "string" || typeof this.role !== "string" || this.company.trim() === "" || this.role.trim() === "" || this.company === null || this.role === null) {
            return false;
        } else {
            return true;
        }
    }
}


// const app1 = new Application("Google", "Frontend Developer");
// const app2 = new Application("", "Frontend Developer");
// const app3 = new Application("Microsoft", "   ");

// // console.log(app1.isValid()); // true
// // console.log(app2.isValid()); // false
// // console.log(app3.isValid()); // false

// const app4 = new Application(null, "Frontend Developer");
// const app5 = new Application(123, "Developer");
// const app6 = new Application("Google", "   ");

// // console.log(app4.isValid()); // false
// // console.log(app5.isValid()); // false
// // console.log(app6.isValid()); // false


// const app7 = new Application(undefined, "Developer");
// const app8 = new Application(true, "Developer");

// // console.log(app7.isValid()); // false
// // console.log(app8.isValid()); // false


const validationBehaviour = {
    isValid() {
        return typeof this.company === "string" &&
            typeof this.role === "string" &&
            this.company.trim() !== "" &&
            this.role.trim() !== "";
    }
};


function createApplication(company, role) {
    return {
        company: company,
        role: role,
        ...validationBehaviour
    };
}



const app1 = createApplication("Google", "Frontend Developer");
const app2 = createApplication("", "Developer");
const app3 = createApplication(null, "Developer");

console.log(app1.isValid()); // true
console.log(app2.isValid()); // false
console.log(app3.isValid()); // false

console.log(Object.hasOwn(app1, "isValid")); // true



const classApp = new Application("Google", "Developer");
const composedApp = createApplication("Google", "Developer");

console.log(Object.hasOwn(classApp, "isValid"));
console.log(Object.hasOwn(composedApp, "isValid"));


console.log(Object.getPrototypeOf(classApp) === Application.prototype);
console.log(Object.getPrototypeOf(composedApp) === Object.prototype);