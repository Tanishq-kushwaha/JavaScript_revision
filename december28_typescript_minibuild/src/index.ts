
import type { Application } from "./types.js";
import { validateApplication } from "./validation.js";
import { saveApplications, loadApplications } from "./storage.js";

// DOM elements
const applicationForm = document.querySelector<HTMLFormElement>("#applicationForm");
const companyInput = document.querySelector<HTMLInputElement>("#company");
const roleInput = document.querySelector<HTMLInputElement>("#role");
const statusSelect = document.querySelector<HTMLSelectElement>("#status");
const applicationsList = document.querySelector<HTMLDivElement>("#applicationsList");
const totalCount = document.querySelector<HTMLSpanElement>("#totalCount");
const message = document.querySelector<HTMLParagraphElement>("#message");

// Check whether required elements exist
if (
    !applicationForm ||
    !companyInput ||
    !roleInput ||
    !statusSelect ||
    !applicationsList ||
    !totalCount ||
    !message
) {
    throw new Error("Required HTML elements not found");
}

// Load saved data
let applications: Application[] = loadApplications();

// Render applications

function renderApplications(): void {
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

    const newApplication: Application = {
        Company: companyInput.value.trim(),
        Role: roleInput.value.trim(),
        Status: statusSelect.value as Application["Status"]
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
