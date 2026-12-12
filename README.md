# TaskFlow – Smart To-Do List Application

A modern, responsive task management application built as part of the **CODSOFT Python Programming Internship – Task 1**.

TaskFlow helps users organize their daily activities, manage tasks, track progress, and stay productive through a clean and interactive dashboard.

## 🚀 Features

- **Add Tasks:** Create new tasks quickly.
- **View Tasks:** Display all tasks in an organized layout.
- **Edit Tasks:** Update task titles whenever needed.
- **Delete Tasks:** Remove tasks you no longer need.
- **Mark as Complete:** Track completed and pending tasks.
- **Search Tasks:** Find tasks easily using the search feature.
- **Filter Tasks:** View all, pending, or completed tasks.
- **Progress Tracking:** Monitor task completion through dashboard statistics.
- **Data Persistence:** Store tasks locally using JSON.
- **Responsive UI:** Modern dashboard designed for a smooth user experience.

## 🛠️ Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- HTML5
- CSS3

### Backend
- Python
- Flask
- Flask-CORS
- REST API
- JSON

## 📁 Project Structure

```text
CODSOFT_TASK1/
│
├── app.py
├── todo.py
├── tasks.json
├── .gitignore
│
└── frontend/
    ├── public/
    ├── screenshots/
    │   ├── home.png
    │   ├── features.png
    │   ├── dashboard.png
    │   └── tasks.png
    ├── src/
    │   ├── assets/
    │   ├── App.jsx
    │   ├── App.css
    │   ├── index.css
    │   └── main.jsx
    ├── package.json
    └── vite.config.js
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/PoorvaBR/CODSOFT_TASK1.git
cd CODSOFT_TASK1
```

### 2. Set Up the Python Backend

Create and activate a virtual environment:

```bash
python -m venv venv
```

Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install flask flask-cors
```

Start the backend:

```bash
python app.py
```

Backend runs at:

`http://127.0.0.1:5000`

### 3. Set Up the React Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the frontend URL shown in your terminal, usually:

`http://localhost:5173`

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve all tasks |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/<id>` | Update a task |
| DELETE | `/api/tasks/<id>` | Delete a task |

## 📸 Application Screenshots

### 1. Home Page

The main landing page of TaskFlow, designed with a modern interface to help users stay productive.

![TaskFlow Home Page](frontend/screenshots/home.png)

### 2. Features Section

Highlights the key features of TaskFlow, including task organization and productivity tracking.

![TaskFlow Features](frontend/screenshots/features.png)

### 3. Dashboard

A productivity dashboard displaying total tasks, completed tasks, pending tasks, and overall progress.

![TaskFlow Dashboard](frontend/screenshots/dashboard.png)

### 4. My Tasks

The task management section where users can add, edit, delete, search, filter, and complete tasks.

![TaskFlow My Tasks](frontend/screenshots/tasks.png)

## 🎯 Internship Details

- **Organization:** CODSOFT
- **Internship:** Python Programming Internship
- **Task:** Task 1 – To-Do List Application
- **Developer:** Poorva B R

## 🌐 Live Demo

[🚀 Open TaskFlow – To-Do List Application](https://codsoft-task-1-bice.vercel.app/)

## 👩‍💻 AuthorLive
**Poorva B R**

GitHub: [PoorvaBR](https://github.com/PoorvaBR)

Project Repository: [CODSOFT_TASK1](https://github.com/PoorvaBR/CODSOFT_TASK1)

---

⭐ If you like this project, consider giving it a star!
