// Step 1: identity<T>

function identity<T>(value: T): T {
    return value;
}
// console.log(identity(100));
// console.log(identity("Hello"));
// console.log(identity(true));


// Step 2 — Generic function vs normal function
function getFirst<T>(items: T[]): T | undefined {
    return items[0];
}

// console.log(getFirst([10, 20, 30]));
// console.log(getFirst(["HTML", "CSS", "JS"]));
// console.log(getFirst([]));


// Step 3 — Generic Constraints
function getName<T extends { name: string }>(item: T): string {
    return item.name;
}

const user = {
    name: "Tanishq",
    age: 19
};

const company = {
    name: "Google",
    location: "USA"
};

// console.log(getName(user));
// console.log(getName(company));
// console.log(getName(123));

// practical use of Generic Constraints.

const applications = [
    { company: "Google", status: "Applied" },
    { company: "Microsoft", status: "Interview" },
    { company: "Amazon", status: "Applied" },
    { company: "Netflix", status: "Interview" },
];


function groupBy<T extends object>(
    items: T[],
    key: keyof T
): Record<string, T[]> {
    return items.reduce<Record<string, T[]>>((acc, item) => {
        const groupKey = String(item[key]);

        if (!acc[groupKey]) {
            acc[groupKey] = [];
        }

        acc[groupKey].push(item);
        return acc;
    }, {});
}

const grouped = groupBy(applications, "status");

// console.log(grouped);
// console.log(grouped["Applied"]);
// console.log(grouped["Interview"]);

// Step 5: Typed Storage Wrapper


function saveData<T>(key: string, value: T): void {
    const result = JSON.stringify(value);
    localStorage.setItem(key, result);
}

function getData<T>(key: string): T | null {
    const result = localStorage.getItem(key);
    if(result === null){
        return null;
    }else{
      return JSON.parse(result);
    }
}

// saveData("username", "Tanishq");
// saveData("age", 19);
// saveData("isStudent", true);

// console.log(getData<string>("username"));
// console.log(getData<number>("age"));
// console.log(getData<boolean>("isStudent"));