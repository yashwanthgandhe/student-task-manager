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