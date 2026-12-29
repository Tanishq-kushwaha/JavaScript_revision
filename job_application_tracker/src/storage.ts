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
                "id" in item &&
                typeof item.id === "string" &&
                "Date" in item &&
                typeof item.Date === "string" &&
                "Source" in item &&
                typeof item.Source === "string" &&
                "Status" in item &&
                (
                    item.Status === "Applied" ||
                    item.Status === "Interview" ||
                    item.Status === "Rejected" ||
                    item.Status === "Offer"
                ) &&
                item.Company.trim() !== "" &&
                item.Role.trim() !== "" &&
                item.Date.trim() !== "" &&
                item.Source.trim() !== ""
            );
        });
    } catch {
        return [];
    }
}