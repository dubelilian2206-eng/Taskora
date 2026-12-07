# Taskora

**Plan better. Do more. Stay organised.**

Taskora is a full-stack Todo Management Web Application developed as part of the Fantracker project assignment.

## Features

- Create new tasks with titles and descriptions.
- View all saved tasks.
- Edit existing tasks.
- Mark tasks as completed or pending.
- Delete tasks.
- Filter tasks by completion status through the REST API.
- Store tasks in PostgreSQL so they remain available after refreshing the application.

## Technologies Used

### Frontend
- React
- Vite
- CSS

### Backend
- Node.js
- Express.js
- REST API

### Database
- PostgreSQL

## Project Structure

```text
FANTRACKER/
├── backend/
│   ├── db.js
│   ├── server.js
│   ├── test-db.js
│   ├── package.json
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
├── .gitignore
└── README.md
```

## Requirements

- Node.js
- npm
- PostgreSQL

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
cd FANTRACKER
```

### 2. Set up the database

Create a PostgreSQL database named:

```sql
CREATE DATABASE fantracker_todos;
```

Connect to the database and create the todos table:

```sql
CREATE TABLE todos (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    is_completed BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### 3. Configure the backend

Navigate to the backend folder:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
DB_USER=postgres
DB_HOST=localhost
DB_NAME=fantracker_todos
DB_PASSWORD=your_postgresql_password
DB_PORT=5432
PORT=5000
```

Replace `your_postgresql_password` with your PostgreSQL password.

Start the backend:

```bash
npm run dev
```

The backend runs at:

```text
http://localhost:5000
```

### 4. Configure the frontend

Open another terminal and navigate to the frontend folder:

```bash
cd frontend
npm install
npm run dev
```

Open the application at the local URL provided by Vite, normally:

```text
http://localhost:5173
```

## REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/todos` | Retrieve all tasks |
| GET | `/api/todos/:id` | Retrieve one task |
| POST | `/api/todos` | Create a task |
| PATCH | `/api/todos/:id` | Update a task |
| DELETE | `/api/todos/:id` | Delete a task |
| GET | `/api/todos?completed=true` | Retrieve completed tasks |
| GET | `/api/todos?completed=false` | Retrieve pending tasks |

## Data Persistence

Taskora uses PostgreSQL to store task information. Tasks remain saved in the database even after the browser is refreshed or the application is restarted.

## Developer

Developed as part of the Fantracker Full-Stack Todo Application assignment.