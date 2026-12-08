# Taskora

**Plan better. Do more. Stay organised.**

Taskora is a full-stack Todo Management Web Application developed for the Fantracker Software Engineering Intern Practical Assessment.

## Features

- Create tasks with titles and descriptions.
- View all saved tasks.
- Edit existing tasks.
- Mark tasks as completed or pending.
- Delete tasks.
- Filter tasks by completion status through the REST API.
- Store tasks in PostgreSQL for persistent data storage.

## Live Application

- Frontend: https://taskora-frontend-deploy.vercel.app/
- Backend API: https://taskora-backend-s3gq.onrender.com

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
Taskora/
├── backend/
│   ├── .env.example
│   ├── db.js
│   ├── server.js
│   ├── test-db.js
│   ├── package.json
│   └── package-lock.json
├── frontend/
│   ├── .env.example
│   ├── public/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── package-lock.json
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
git clone https://github.com/dubelilian2206-eng/Taskora.git
cd Taskora
```

### 2. Set up the database

Create a PostgreSQL database named `fantracker_todos`.

```sql
CREATE DATABASE fantracker_todos;
```

Connect to the database and create the todos table:

```sql
CREATE TABLE todos (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    is_completed BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

### 3. Configure the backend

Navigate to the backend folder:

```bash
cd backend
npm install
```

Create a `.env` file in the backend folder using `.env.example` as a guide.

Configure it with your local PostgreSQL connection:

```env
PORT=5000
DATABASE_URL=postgresql://postgres:your_postgresql_password@localhost:5432/fantracker_todos
```

Replace the example password with your own PostgreSQL password.

Start the backend:

```bash
npm run dev
```

The backend runs at:

```text
http://localhost:5000
```

### 4. Configure the frontend

Open a second terminal from the project root and navigate to the frontend folder:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_API_URL=http://localhost:5000/api/todos
```

Start the frontend:

```bash
npm run dev
```

Open the local URL provided by Vite, normally:

```text
http://localhost:5173
```

## REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/todos | Retrieve all tasks |
| GET | /api/todos/:id | Retrieve one task |
| POST | /api/todos | Create a task |
| PATCH | /api/todos/:id | Update a task |
| DELETE | /api/todos/:id | Delete a task |
| GET | /api/todos?completed=true | Retrieve completed tasks |
| GET | /api/todos?completed=false | Retrieve pending tasks |

## Data Persistence

Taskora uses PostgreSQL to store task information. Tasks remain available after browser refreshes and application restarts.

## Developer

Developed by Lilian Dube as part of the Fantracker Software Engineering Intern Practical Assessment.
