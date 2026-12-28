// compiler experiment

function greet(name: string) {
    return `Hello ${name}`;
}

console.log(greet("Tanishq"));

// Null checking experiment


function findUsername(): string | null {
    return null;
}

const username = findUsername();

if (username === null) {
    console.log("Username not found");
} else {
    console.log(username.toUpperCase());
}