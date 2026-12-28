import { validateApplication } from "./validation.js";
import { saveApplications, loadApplications } from "./storage.js";
// DOM elements
const applicationForm = document.querySelector("#applicationForm");
const companyInput = document.querySelector("#company");
const roleInput = document.querySelector("#role");
const statusSelect = document.querySelector("#status");
const applicationsList = document.querySelector("#applicationsList");
const totalCount = document.querySelector("#totalCount");
const message = document.querySelector("#message");
// Check whether required elements exist
if (!applicationForm ||
    !companyInput ||
    !roleInput ||
    !statusSelect ||
    !applicationsList ||
    !totalCount ||
    !message) {
    throw new Error("Required HTML elements not found");
}
// Load saved data
let applications = loadApplications();
// Render applications
function renderApplications() {
    if (!applicationsList || !totalCount) {
        return;
    }
    applicationsList.replaceChildren();
    totalCount.textContent = String(applications.length);
    applications.forEach((application) => {
        const card = document.createElement("div");
        const company = document.createElement("h3");
        const role = document.createElement("p");
        const status = document.createElement("span");
        company.textContent = application.Company;
        role.textContent = application.Role;
        status.textContent = application.Status;
        card.append(company, role, status);
        applicationsList.append(card);
    });
}
// Handle form submission
applicationForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const newApplication = {
        Company: companyInput.value.trim(),
        Role: roleInput.value.trim(),
        Status: statusSelect.value
    };
    if (!validateApplication(newApplication)) {
        message.textContent = "Please enter a valid company and role.";
        return;
    }
    applications.push(newApplication);
    saveApplications(applications);
    renderApplications();
    applicationForm.reset();
    message.textContent = "Application added successfully!";
});
// Initial render
renderApplications();
//# sourceMappingURL=index.js.map