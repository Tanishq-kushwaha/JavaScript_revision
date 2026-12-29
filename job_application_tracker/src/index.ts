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

const totalCount = document.querySelector<HTMLSpanElement>("#totalCount");
const interviewCount = document.querySelector<HTMLSpanElement>("#interviewCount");
const offerCount = document.querySelector<HTMLSpanElement>("#offerCount");

const message = document.querySelector<HTMLParagraphElement>("#message");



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

let applications: Application[] = loadApplications();



function renderApplications(): void {

}