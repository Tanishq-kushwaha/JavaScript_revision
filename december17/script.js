try {
    console.log("Program started");

    let result = JSON.parse("hello");

    console.log(result);
} catch (error) {
    console.log("Something went wrong");
    console.log(error.message);
}

console.log("Program continues");