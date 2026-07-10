# MedTrack — Hospital Management Dashboard

A React-based hospital management dashboard to manage patients, doctors, and appointments in real time.

## Features
- **Dashboard** — live overview of total patients, available doctors, and today's appointments
- **Patients** — add, edit, delete patient records (name, age, condition, admission status)
- **Doctors** — manage doctor profiles with specialization and availability
- **Appointments** — schedule appointments with status tracking (Scheduled / Completed / Cancelled)
- Data persists in the browser using localStorage

## Tech Stack
React 19, Vite, React Router, Context API, CSS

## Screenshots
![Dashboard](screenshots/dashboard.png)
![Patients](screenshots/patients.png)
![Appointments](screenshots/appointments.png)

## How to Run
```bash
git clone https://github.com/Jagan1706/hospital-management.git
cd hospital-management
npm install
npm run dev
```

## What I Learned
Building this helped me get hands-on with React Context for global state management and structuring a multi-page dashboard with React Router.
