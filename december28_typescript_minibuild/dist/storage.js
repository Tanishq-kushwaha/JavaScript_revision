// applications save
export function saveApplications(applications) {
    localStorage.setItem("applications", JSON.stringify(applications));
}
// saved applications retrieve
export function loadApplications() {
    const result = localStorage.getItem("applications");
    if (result === null) {
        return [];
    }
    try {
        const parsed = JSON.parse(result);
        if (!Array.isArray(parsed)) {
            return [];
        }
        return parsed.filter((item) => {
            return (typeof item === "object" &&
                item !== null &&
                "Company" in item &&
                typeof item.Company === "string" &&
                "Role" in item &&
                typeof item.Role === "string" &&
                "Status" in item &&
                (item.Status === "Applied" ||
                    item.Status === "Interview" ||
                    item.Status === "Rejected") &&
                item.Company.trim() !== "" &&
                item.Role.trim() !== "");
        });
    }
    catch {
        return [];
    }
}
//# sourceMappingURL=storage.js.map