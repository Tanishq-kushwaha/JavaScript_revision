export function validateApplication(application) {
    if (application.Company.trim() === "" || application.Role.trim() === "" || application.Source.trim() === "" || application.Date.trim() === "") {
        return false;
    }
    return true;
}
//# sourceMappingURL=validation.js.map