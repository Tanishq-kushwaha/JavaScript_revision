import type { Application } from "./types.js";


// applications save
export function saveApplications(applications: Application[]): void {
    localStorage.setItem("applications", JSON.stringify(applications));
}



// saved applications retrieve
export function loadApplications(): Application[] {
    let result = localStorage.getItem("applications");
    if (result === null) {
        return [];
    }
    const parsed: unknown = JSON.parse(result);
    if (Array.isArray(parsed)) {
        for(let i = 0; i < parsed.length; i++){
           typeof parsed[i] === "object" && parsed[i] !== null
        }
        return parsed;
    } else {
        return [];
    }
}