// const user = {
//     name: "Tanishq"
// };

// // console.log(user.name);
// // console.log(user.toString());

// // console.log(Object.getPrototypeOf(user));
// // console.log(Object.hasOwn(user, "name"));
// // console.log(Object.hasOwn(user, "toString"));

// // console.log("name" in user);
// // console.log("toString" in user);


// // const prototype = Object.getPrototypeOf(user);
// // console.log(Object.hasOwn(prototype, "toString"));
// function User(name) {
//     this.name = name;
// }

// const user1 = new User("Tanishq");
// const user2 = new User("Rahul");

// // console.log(user1.name);
// // console.log(user2.name);
// console.log(Object.getPrototypeOf(user1) === User.prototype);


// User.prototype.greet = function () {
//     return "Hello " + this.name;
// };

// // console.log(user1.greet());
// // console.log(user2.greet());

// console.log(user1.greet === User.prototype.greet);
// console.log(user2.greet === User.prototype.greet);


// class User {
//     constructor(name) {
//         this.name = name;
//     }

//     greet() {
//         return "Hello " + this.name;
//     }
// }

// const user1 = new User("Tanishq");
// const user2 = new User("Rahul");



// console.log(user1.greet());
// console.log(user2.greet());

// console.log(user1.greet === user2.greet);

// console.log(Object.getPrototypeOf(user1) === User.prototype);



// const validationBehaviour = {
//     isValid() {
//         return this.name.trim().length >= 3;
//     }
// };

// const application = {
//     name: "Frontend Developer",
//     ...validationBehaviour
// };

// console.log(application.isValid());



// application.name = "JS";
// console.log(application.isValid());
// application.name = "React";
// console.log(application.isValid());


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


const app1 = new Application("Google", "Frontend Developer");
const app2 = new Application("", "Frontend Developer");
const app3 = new Application("Microsoft", "   ");

console.log(app1.isValid()); // true
console.log(app2.isValid()); // false
console.log(app3.isValid()); // false

const app4 = new Application(null, "Frontend Developer");
const app5 = new Application(123, "Developer");
const app6 = new Application("Google", "   ");

console.log(app4.isValid()); // false
console.log(app5.isValid()); // false
console.log(app6.isValid()); // false


const app7 = new Application(undefined, "Developer");
const app8 = new Application(true, "Developer");

console.log(app7.isValid()); // false
console.log(app8.isValid()); // false