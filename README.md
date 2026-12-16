# Student Task Manager

A full-stack web application that helps students organize and manage their daily tasks.

## Features

- Create tasks with title, description and priority.
- View all tasks.
- Edit existing tasks.
- Delete tasks.
- Mark tasks as completed or pending.
- Filter tasks by status.
- View total, completed and pending task statistics.
- Input validation and error handling.
- Persistent data storage using MongoDB Atlas.
- Responsive user interface.

## Technologies Used

**Frontend:** React, JavaScript, CSS, Vite

**Backend:** Node.js, Express.js

**Database:** MongoDB Atlas, Mongoose

## Project Structure

```text
student-task-manager/
├── client/
│   └── src/
│       ├── App.jsx
│       ├── App.css
│       └── main.jsx
├── server/
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   └── server.js
├── .gitignore
└── README.md
```

## Setup Instructions

### Backend

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5001
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
```

Start the backend:

```bash
npm run dev
```

### Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/health | Health check |
| GET | /api/tasks | Get all tasks |
| POST | /api/tasks | Create task |
| PUT | /api/tasks/:id | Update task |
| DELETE | /api/tasks/:id | Delete task |

## Testing

The application has been manually tested for task creation, editing, deletion, completion, filtering, data persistence and input validation.

## Security

MongoDB connection credentials are stored in an environment file and excluded from Git.

## Future Enhancements

- User authentication.
- Task due dates and reminders.
- Search and sorting.
- Automated testing.

## Author

Developed as a full-stack software development internship assessment project using React, Node.js, Express and MongoDB.
## Application Screenshots

### 1. Main Dashboard
![Main Dashboard](screenshots/task-manager-dashboard2.png)

### 2. Task Management
![Task Management](screenshots/task-manager-dashboard1.png)

## Code0 AI-Assisted Development

I used the Code0 VS Code extension to review and understand my Student Task Manager application.

### Activity 1: Mongoose Task Model Review
- File reviewed: `server/models/Task.js`
- Asked Code0 to explain schema fields, validation rules, and possible improvements.
- Learned about required fields, trimming, maximum length, enum validation, default values, and timestamps.
- Independently checked the suggestions against the existing application.

### Activity 2: Express API Review
- File reviewed: `server/routes/taskRoutes.js`
- Asked Code0 to review GET, POST, PUT, and DELETE routes.
- Learned about API validation, MongoDB operations, error handling, and security considerations.
- Independently verified Mongoose validation and reviewed the suggested improvements.

### My Learning
Code0 helped me understand my existing code, identify potential improvements, and think about API security. I also learned to verify AI-generated suggestions before applying them.

### Activity 3: React Frontend Review
- File reviewed: `client/src/App.jsx`
- Asked Code0 to explain React hooks, API calls, task creation, editing, deletion, filtering, and completion.
- Learned how `useState` manages component data and `useEffect` loads tasks.
- Identified potential improvements in error handling, loading feedback, performance, and accessibility.
- Independently reviewed the suggestions without automatically applying changes.

### Activity 4: Test Case Generation
- Project reviewed: Student Task Manager.
- Asked Code0 to generate 10 test cases covering frontend, backend APIs, validation, MongoDB persistence, and error handling.
- Received test steps and expected results for creating, editing, deleting, completing, and filtering tasks.
- Also received API test scenarios for GET, POST, PUT, and DELETE operations.
- Reviewed the generated test cases and corrected inaccurate AI suggestions.
- Used the test cases as a manual testing checklist.

## Test Plan

| Test Area | Test Scenarios |
|---|---|
| Frontend | Create, edit, delete, complete and filter tasks |
| Backend | GET, POST, PUT and DELETE API requests |
| Validation | Missing title and invalid priority |
| MongoDB | Data persistence after server restart |
| Error Handling | Non-existent task IDs and invalid ObjectIds |

**Testing approach:** Manual testing using the browser and curl commands.

**Note:** Test cases are documented separately from test results. Only executed tests are marked as passed.