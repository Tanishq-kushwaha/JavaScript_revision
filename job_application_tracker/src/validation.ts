
import type { Application } from "./types.js";


export function validateApplication(application: Application): boolean {
    if (application.Company.trim() === "" || application.Role.trim() === "" || application.Source.trim() === "" || application.Date.trim() === "") {
        return false;
    }
    return true;

}