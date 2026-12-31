# APPLY — Job Application Tracker

A TypeScript-based job application tracker that helps users organize and manage their job applications in one place.

## Features

- Add new job applications.
- Edit existing applications.
- Delete applications.
- Search applications by company name or role.
- Filter applications by status.
- Dashboard showing total applications, interviews and offers.
- Save application data using browser Local Storage.
- Form validation for required fields.
- Data persists after page reload.

## Screenshots

### Dashboard

![APPLY Dashboard](screenshots/dashboard.png)

## Tech Stack

- HTML5
- CSS3
- TypeScript
- JavaScript (compiled output)
- Browser Local Storage
- Git and GitHub

## Getting Started

### Prerequisites

- Node.js and npm
- A modern web browser
- Visual Studio Code (recommended)

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Tanishq-kushwaha/JavaScript_revision.git
   ```

2. Open the project directory:

   ```bash
   cd JavaScript_revision/job_application_tracker
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Compile TypeScript:

   ```bash
   npx tsc
   ```

5. Open `index.html` using a local development server such as VS Code Live Server.

## Project Structure

```text
job_application_tracker/
├── src/
│   ├── index.ts
│   ├── storage.ts
│   ├── types.ts
│   └── validation.ts
├── dist/
├── index.html
├── style.css
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

## Data Storage

Application records are stored locally in the browser using Local Storage. No backend database is currently configured.

## Known Limitations

- Data is stored only in the current browser's Local Storage.
- Applications do not automatically sync across devices.
- Clearing browser storage can remove saved application records.
- No user authentication or cloud backup.

## Author

Tanishq Kushwaha

## License

This project is currently for educational and portfolio purposes.
