import { validateApplication } from "./validation.js";
import { saveApplications, loadApplications } from "./storage.js";
const data1 = {
    Company: "Google",
    Role: "Frontend Developer",
    Status: "Applied"
};
// const data2: Application = {
//     Company: "Microsoft",
// Role: "Backend Developer",
// Status: "Pending",
// }
const data3 = {
    Company: "Microsoft",
    Role: "Backend Developer",
    Status: "Applied",
};
export let arr = [data1, data3];
console.log(validateApplication(data1));
console.log(validateApplication(data3));
saveApplications(arr);
let value = loadApplications();
console.log(value);
//# sourceMappingURL=index.js.map