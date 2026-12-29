import { validateApplication } from "./validation.js";
import { saveApplications, loadApplications } from "./storage.js";
const applicationForm = document.querySelector("#applicationForm");
const companyInput = document.querySelector("#company");
const roleInput = document.querySelector("#role");
const dateInput = document.querySelector("#date");
const sourceInput = document.querySelector("#source");
const statusSelect = document.querySelector("#status");
const applicationsList = document.querySelector("#applicationsList");
const totalCount = document.querySelector("#totalCount");
const interviewCount = document.querySelector("#interviewCount");
const offerCount = document.querySelector("#offerCount");
const message = document.querySelector("#message");
if (applicationForm === null ||
    companyInput === null ||
    roleInput === null ||
    dateInput === null ||
    sourceInput === null ||
    statusSelect === null ||
    applicationsList === null ||
    totalCount === null ||
    interviewCount === null ||
    offerCount === null ||
    message === null) {
    throw new Error("Required HTML elements not found");
}
const appList = applicationsList;
const total = totalCount;
const interviews = interviewCount;
const offers = offerCount;
let applications = loadApplications();
function renderApplications() {
    appList.replaceChildren();
    total.textContent = String(applications.length);
    interviews.textContent = String(applications.filter(app => app.Status === "Interview").length);
    offers.textContent = String(applications.filter(app => app.Status === "Offer").length);
    applications.forEach((application) => {
        const card = document.createElement("div");
        const company = document.createElement("h3");
        const role = document.createElement("p");
        const date = document.createElement("p");
        const source = document.createElement("p");
        const status = document.createElement("span");
        company.textContent = application.Company;
        role.textContent = application.Role;
        date.textContent = application.Date;
        source.textContent = application.Source;
        status.textContent = application.Status;
        card.append(company, role, date, source, status);
        appList.append(card);
    });
}
//# sourceMappingURL=index.js.map