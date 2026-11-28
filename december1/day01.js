// Apne profile ke 7 variables declare karo.
// Appropriate data types use karo.

const name = "Tanishq";
let age = 18;
let course = "information Technology";
let isLearningJS = true;
let percentage = 88;
let address = null;
let futureGoal = undefined;


// Har variable ka value aur typeof print karo.
console.log(name);
console.log(typeof name);
console.log(age);
console.log(typeof age);
console.log(course);
console.log(typeof course);
console.log(isLearningJS);
console.log(typeof isLearningJS);
console.log(percentage);
console.log(typeof percentage);
console.log(address);
console.log(typeof address);
console.log(futureGoal);
console.log(typeof futureGoal);

// Ek variable let se banao aur uski value change karke print karo.
let marks = 55;
marks = 76;
console.log(`marks : ${marks}`);

// Block Scope

{
    let height = 23;
    const width = 79;
    console.log(height);
    console.log(width);
}

// console.log(height); // undefined
// console.log(width);  // undefined


// Teen valid variable names aur teen invalid variable names ke examples comments mein likho.

// valid variables
let maxHight = 25;
let $score = 2;
let yourName = "Tanishq";

// invalid variable name

//let 32 = 65;
// let Mo-han = "mohan";
// let 1he = "raghav";




const profile = {
    name: "Tanishq",
    age: 18,
    course: "information technology",
    isLearningJS: true,
    percentage: 88
};

console.log("------ MY PROFILE ------");
console.log(`Name : ${profile.name}`);
console.log(`Age : ${profile.age}`);
console.log(`Course : ${profile.course}`);
console.log(`Learning JavaScript: ${profile.isLearningJS}`);
console.log(`Percentage : ${profile.percentage}`);
console.log("------------------------");
