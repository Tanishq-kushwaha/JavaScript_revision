
import type { Application } from "./types.js";

export function validateApplication(application: Application): boolean{
    if(application.Company.trim() === "" || application.Role.trim() === ""){
     return false;
    }
        return true;
}