import type { Application } from "./types.js";

// for saving application in local storage 
export function saveApplications(applications: Application[]): void {
    localStorage.setItem("applications", JSON.stringify(applications));
}


// for retreve data from local storage 
export function loadApplications(): Application[] {
    const result = localStorage.getItem("applications");
    if (result === null) {
        return [];
    }
    try {
        const parsed: unknown = JSON.parse(result);

        if (!Array.isArray(parsed)) {
            return [];
        }
        return parsed.filter((item): item is Application => {
            return (
                typeof item === "object" &&
                item !== null &&
                "Company" in item &&
                typeof item.Company === "string" &&
                "Role" in item &&
                typeof item.Role === "string" &&
                "Status" in item &&
                (
                    item.Status === "Applied" ||
                    item.Status === "Interview" ||
                    item.Status === "Rejected"
                ) &&
                item.Company.trim() !== "" &&
                item.Role.trim() !== ""
            );
        });
    } catch (error) {
        return [];
    }
}