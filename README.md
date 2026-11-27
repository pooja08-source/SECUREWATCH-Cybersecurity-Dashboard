# SECUREWATCH – Cybersecurity Monitoring Dashboard

## About the Project
SECUREWATCH is a cybersecurity monitoring dashboard developed using React. It displays security events and identifies suspicious activities using simulated security logs.

## Features
- Security event monitoring
- Detection of repeated failed login attempts
- Suspicious IP activity identification
- Unusual access detection
- Security alerts with severity levels
- Search and filter security logs
- Dashboard overview with event statistics

## Technologies Used
- React.js
- JavaScript
- HTML5
- CSS3
- Vite

## Detection Logic

The application uses predefined rules to analyse sample security logs.

1. **Brute Force Attempt:** Detects five or more failed login attempts from the same IP address.
2. **Suspicious IP Activity:** Identifies activity from predefined flagged sample IP addresses.
3. **Unusual Access:** Generates an alert when an unusual access event is recorded.
4. **Possible Account Compromise:** Flags an IP with multiple failed login attempts and at least one successful login.

## Installation and Execution

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate to the project folder:

```bash
cd Task3-Live-Demo
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal.

## Note
This project currently uses simulated security logs and predefined detection rules. It does not monitor real systems or collect live security events. It is a prototype that can be extended to integrate real-time log sources.

## Project Purpose
Developed as part of a Cybersecurity Internship Task.