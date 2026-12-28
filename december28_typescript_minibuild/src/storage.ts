import type { Application } from "./types.js";


// applications save
export function saveApplications(applications:Application[]): void{
      localStorage.setItem("applications", JSON.stringify(applications));
}



// saved applications retrieve
export function loadApplications():Application[]{
  let result = localStorage.getItem("applications");
  if(result === null){
    return [];
  }
  return JSON.parse(result);
}