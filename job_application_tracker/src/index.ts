import type { Application } from "./types.js";

import { validateApplication } from "./validation.js";

import {
    saveApplications,
    loadApplications
} from "./storage.js";


const applicationForm = document.querySelector<HTMLFormElement>("#applicationForm");
const companyInput = document.querySelector<HTMLInputElement>("#company");
const roleInput = document.querySelector<HTMLInputElement>("#role");
const dateInput = document.querySelector<HTMLInputElement>("#date");
const sourceInput = document.querySelector<HTMLInputElement>("#source");
const statusSelect = document.querySelector<HTMLSelectElement>("#status");

const applicationsList = document.querySelector<HTMLDivElement>("#applicationsList");
const searchInput = document.querySelector<HTMLInputElement>("#searchInput");
const statusFilter = document.querySelector<HTMLSelectElement>("#statusFilter");
const emptyStateTemplate = document.querySelector<HTMLTemplateElement>("#emptyStateTemplate");

const totalCount = document.querySelector<HTMLSpanElement>("#totalCount");
const interviewCount = document.querySelector<HTMLSpanElement>("#interviewCount");
const offerCount = document.querySelector<HTMLSpanElement>("#offerCount");

const message = document.querySelector<HTMLParagraphElement>("#message");


//null checking 
if (applicationForm === null ||
    companyInput === null ||
    roleInput === null ||
    dateInput === null ||
    sourceInput === null ||
    statusSelect === null ||
    applicationsList === null ||
    emptyStateTemplate === null ||
    totalCount === null ||
    interviewCount === null ||
    offerCount === null ||
    message === null ||
    searchInput === null ||
    statusFilter === null) {
    throw new Error("Required HTML elements not found");
}
// Store non-null DOM references in aliases
// so they can be safely accessed inside callback functions.
const companyField = companyInput;
const roleField = roleInput;
const dateField = dateInput;
const sourceField = sourceInput;
const statusField = statusSelect;

const appList = applicationsList;
const emptyState = emptyStateTemplate;
const total = totalCount;
const interviews = interviewCount;
const offers = offerCount;
const searchField = searchInput;
const statusFilterField = statusFilter;
const form = applicationForm;


let applications: Application[] = loadApplications();

let editingId: string | null = null;



function renderApplications(): void {
    appList.replaceChildren();

    const searchTerm = searchField.value.trim().toLowerCase();

    const selectedStatus = statusFilterField.value;

    const filteredApplications = applications.filter((app) => {
        const matchesSearch =
            app.Company.toLowerCase().includes(searchTerm) ||
            app.Role.toLowerCase().includes(searchTerm);

        const matchesStatus =
            selectedStatus === "All" || app.Status === selectedStatus;

        return matchesSearch && matchesStatus;
    });


    total.textContent = String(applications.length);

    interviews.textContent = String(
        applications.filter(app => app.Status === "Interview").length
    );

    offers.textContent = String(
        applications.filter(app => app.Status === "Offer").length
    );

    if (filteredApplications.length === 0) {
        if (applications.length === 0) {
            appList.append(emptyState.content.cloneNode(true));
        } else {
            const noResults = document.createElement("p");
            noResults.textContent = "No matching applications found.";
            appList.append(noResults);
        }

        return;
    }

    filteredApplications.forEach((application) => {
        const card = document.createElement("div");
        card.className = "application-card";
        const company = document.createElement("h3");
        const role = document.createElement("p");
        const date = document.createElement("p");
        const source = document.createElement("p");
        const status = document.createElement("span");
        const details = document.createElement("div");
        details.className = "application-details";

        const actions = document.createElement("div");
        actions.className = "application-actions";

        //edit button 
        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-button";
        editButton.addEventListener("click", () => {
            companyField.value = application.Company;
            roleField.value = application.Role;
            dateField.value = application.Date;
            sourceField.value = application.Source;
            statusField.value = application.Status;


            editingId = application.id;
        });

        //delete button
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-button";
        deleteButton.addEventListener("click", () => {
            const result = applications.filter((app) => {
                return app.id !== application.id;
            });
            if (editingId === application.id) {
                editingId = null;
                form.reset();
            }
            applications = result;
            saveApplications(applications);
            renderApplications();
        });

        company.textContent = application.Company;
        role.textContent = application.Role;
        date.textContent = application.Date;
        source.textContent = application.Source;
        status.textContent = application.Status;

        details.append(company, role, date, source, status);
        actions.append(editButton, deleteButton);

        card.append(details, actions);
        appList.append(card);
    });
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const application: Application = {
        id: editingId ?? crypto.randomUUID(),
        Company: companyField.value.trim(),
        Role: roleField.value.trim(),
        Date: dateField.value,
        Source: sourceField.value.trim(),
        Status: statusField.value as Application["Status"],
    };

    if (!validateApplication(application)) {
        message.textContent = "Please complete all fields before saving.";
        return;
    }

    if (editingId !== null) {
        applications = applications.map((app) => {
            return app.id === editingId ? application : app;
        });
    } else {
        applications.push(application);
    }


    saveApplications(applications);
    renderApplications();
    form.reset();
    editingId = null;
    message.textContent = "Application saved successfully.";
});

searchField.addEventListener("input", () => {
    renderApplications();
});

statusFilterField.addEventListener("change", () => {
    renderApplications();
});

renderApplications();