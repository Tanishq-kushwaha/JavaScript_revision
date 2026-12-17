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
