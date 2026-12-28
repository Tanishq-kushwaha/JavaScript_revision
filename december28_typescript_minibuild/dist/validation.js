export function validateApplication(application) {
    if (application.Company.trim() === "" || application.Role.trim() === "") {
        return false;
    }
    return true;
}
//# sourceMappingURL=validation.js.map