try {
    console.log("Program started");

    let result = JSON.parse('{"name":"Tanishq"}');

    console.log(result);
} catch (error) {
    console.log("Something went wrong");
    console.log(error.message);
}finally{ 
    console.log("Operation finished");
}
console.log("Program continues");