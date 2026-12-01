# Personal Task Manager

A full-stack web application that helps users organize and manage their daily tasks efficiently. Users can create, view, edit, delete and complete tasks, set priorities and due dates, and track their progress through a simple dashboard.

## Features

- **Add Tasks:** Create tasks with a title, description, due date and priority.
- **View Tasks:** Display all saved tasks.
- **Edit Tasks:** Update existing task details.
- **Delete Tasks:** Remove tasks when they are no longer needed.
- **Task Status:** Mark tasks as Pending or Completed.
- **Task Filtering:** Filter tasks by All, Pending and Completed.
- **Priority Management:** Assign Low, Medium or High priority.
- **Overdue Highlighting:** Identify pending tasks whose due dates have passed.
- **Dashboard:** View total, pending, completed and overdue task counts.
- **Data Persistence:** Store task information in MongoDB.
- **Validation:** Prevent invalid task entries.

## Technologies Used

| Technology | Purpose |
|---|---|
| MongoDB | Database |
| Express.js | Backend framework |
| React.js | Frontend library |
| Node.js | JavaScript runtime |
| TypeScript | Type-safe frontend development |
| Mongoose | MongoDB object modeling |
| HTML5 | Structure |
| CSS3 | Styling |
| JavaScript | Programming |
| Git & GitHub | Version control |

## Project Structure

```text
Task Manager/
│
├── backend/
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── App.tsx
│   │   ├── App.css
│   │   └── main.tsx
│   ├── package.json
│   └── index.html
│
└── README.md
```

## Screenshots

Add screenshots of your application here.

### Dashboard
![Task Manager Dashboard](screenshots/dashboard.png)

### Task Management
![Task Management](screenshots/tasks.png)

> Create a `screenshots` folder in the root directory and add your actual application screenshots using the filenames shown above.

## Installation and Execution

### Prerequisites

Make sure you have installed:

- Node.js and npm
- MongoDB Community Server
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Kshama-Acharya/Task-Manager.git
```

### 2. Navigate to the project directory

```bash
cd Task-Manager
```

### 3. Install backend dependencies

```bash
cd backend
npm install
```

### 4. Start the backend server

```bash
npm run dev
```

The backend runs on port 5000.

### 5. Install frontend dependencies

Open another terminal:

```bash
cd Task-Manager/frontend
npm install
```

### 6. Start the frontend

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser (usually `http://localhost:5173/`).

### 7. Database

Make sure MongoDB is running locally.

The application uses the `taskmanager` database and the `tasks` collection.

Default local MongoDB connection:

```text
mongodb://127.0.0.1:27017/taskmanager
```

## Future Improvements

- User authentication and authorization.
- Individual task management for multiple users.
- Cloud deployment.
- Improved task reminders and notifications.

## Author

**Kshama U Acharya**

- GitHub: [Kshama-Acharya](https://github.com/Kshama-Acharya)
- LinkedIn: [Kshama U Acharya](https://linkedin.com/in/kshamauacharya)

---

Developed as a full-stack web development project.
