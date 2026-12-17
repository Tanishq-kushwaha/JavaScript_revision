const user = {
    name: "Tanishq"
};

// console.log(user.name);
// console.log(user.toString());

// console.log(Object.getPrototypeOf(user));
// console.log(Object.hasOwn(user, "name"));
// console.log(Object.hasOwn(user, "toString"));

// console.log("name" in user);
// console.log("toString" in user);


// const prototype = Object.getPrototypeOf(user);
// console.log(Object.hasOwn(prototype, "toString"));
console.log(Object.getPrototypeOf(user1) === User.prototype);