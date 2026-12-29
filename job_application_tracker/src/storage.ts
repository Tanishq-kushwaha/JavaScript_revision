import type { Application } from "./types.js";

// for saving application in local storage 
export function saveApplications(applications: Application[]): void{
     localStorage.setItem("applications", JSON.stringify(applications));
}


// for retreve data from local storage 
export function loadApplications(): Application[]{
     const
}