# StudentHub – Student Management System

StudentHub is a full-stack student record management application built with the MERN stack. It helps an administrator create, view, search, filter, update and delete student records from a clean responsive dashboard.

## Features
- Dashboard summary: total, active and inactive students, plus departments represented in the records.
- Create, read, update and delete student records (CRUD).
- Search by student name, register number or email.
- Filter by department and active/inactive status.
- Form validation on the client and schema validation on the server.
- Duplicate register-number and email protection through MongoDB unique indexes.
- Centralised API error handling and user-friendly error messages.
- Responsive layout for desktop, tablet and mobile screens.

## Technology stack
- React 18 and Vite – frontend
- CSS – responsive interface
- Node.js and Express – REST API
- MongoDB and Mongoose – persistence and schema validation
- Axios – frontend API requests
- Lucide React – interface icons

## Architecture
```text
Browser (React + Vite :5173)
        | Axios / HTTP JSON
        v
Express REST API (Node.js :5000)
        | Mongoose
        v
MongoDB database (studenthub)
```

### Main folders
```text
client/src/components  Reusable UI components (student form)
client/src/pages       Dashboard and student directory
client/src/services    Axios API client
server/config          MongoDB connection
server/models          Mongoose Student schema
server/controllers     CRUD and dashboard-statistics logic
server/routes          REST endpoint definitions
server/middleware      404 and error-handling middleware
```

## Requirements
- Node.js 18 or later and npm
- MongoDB Community Server running locally, or a MongoDB Atlas connection string
- Visual Studio Code (recommended)

## Setup and run
1. Open the `StudentHub` folder in VS Code.
2. Install root dependencies:
   ```bash
   npm install
   ```
3. Install backend and frontend dependencies:
   ```bash
   npm install --prefix server
   npm install --prefix client
   ```
4. Create `server/.env` by copying `server/.env.example`. Update `MONGODB_URI` if your database is hosted on Atlas. For a local MongoDB server, the example URI works when MongoDB is running.
5. Start both applications from the project root:
   ```bash
   npm run dev
   ```
6. Open `http://localhost:5173` in your browser. The API runs at `http://localhost:5000`.
7. Check the backend health endpoint at `http://localhost:5000/api/health`.

### Run separately
```bash
npm run server
npm run client
```

## API endpoints
Base URL: `http://localhost:5000/api`

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/health` | API health check |
| GET | `/students` | List students; supports `search`, `department`, `status` query parameters |
| GET | `/students/stats` | Dashboard counts and department totals |
| GET | `/students/:id` | Get one student |
| POST | `/students` | Create a student |
| PUT | `/students/:id` | Update a student |
| DELETE | `/students/:id` | Delete a student |

### Example student JSON
```json
{
  "name": "Ananya Rao",
  "registerNumber": "BCA2026001",
  "email": "ananya@example.com",
  "phone": "9876543210",
  "department": "BCA",
  "year": 2,
  "status": "Active"
}
```

## Testing checklist
- [ ] Health endpoint returns a successful response.
- [ ] Add a student with valid details; confirm it appears in the directory and MongoDB.
- [ ] Try an invalid email and confirm validation prevents submission.
- [ ] Try a duplicate register number or email and confirm the API returns a conflict message.
- [ ] Search by name, register number and email.
- [ ] Filter by department and status.
- [ ] Edit a student's details and confirm the changes persist after refresh.
- [ ] Delete a student and confirm it is removed.
- [ ] Stop the backend and confirm the frontend displays a connection error.

## Code0 AI development experience
The assessment requires use of the Code0 VS Code extension. Record your actual use here; do not claim an activity until you have performed and verified it. Suggested activities to complete and document:

1. **Understand the project structure:** Ask Code0 to explain the React, Express, controller, route and Mongoose model flow. Independently trace one request from the UI to MongoDB.
2. **Build a UI component:** Use Code0 to assist with the student form or dashboard component. Review the generated code and test the form in the browser.
3. **Create or review an API:** Ask Code0 to help inspect the student CRUD endpoints. Verify each endpoint using Postman or Thunder Client.
4. **Debug validation:** Ask Code0 to help identify a validation or duplicate-record issue. Reproduce the issue, apply the fix and retest it.
5. **Refactor and test:** Ask Code0 to review error handling or API calls. Check that the change works and explain why it is better.

For each activity, add the date, the prompt or task, what Code0 suggested, what you changed or verified independently, and the outcome. Include screenshots if possible.

## Screenshots / demo
Add genuine screenshots of your running application to the `screenshots/` folder and embed them here, for example:

```md
![StudentHub dashboard](screenshots/dashboard.png)
```

Add a short screen-recording or deployed demo link here after creating one.

## Known limitations
- This assessment version is a single-admin demonstration and does not include login/authentication or role-based access control.
- Student records currently have no pagination; the directory loads all records matching the filters.
- Phone number is optional and is validated for a basic format only.
- The app requires a reachable MongoDB database and a running backend API.

## GitHub submission
Create a **public** repository named `StudentHub` and push this project. Do not commit `server/.env` or any database credentials. Add your repository URL and any deployed demo link to your submission email after verifying they work.
