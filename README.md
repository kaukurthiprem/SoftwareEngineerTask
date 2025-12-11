✅ FINAL README.md (copy–paste into your project)
📌 Project: Mini Project Management System

A full-stack application built with Django + GraphQL (Backend) and React + Apollo Client (Frontend) for managing Projects, Tasks, Comments, Organizations, CRUD operations, etc.

🚀 Features Implemented
✅ Backend (Django + Graphene-Django)

Organization Model

Project Model

Task Model

Task Comments Model

GraphQL Schema

Queries

projectsByOrg(slug)

project(id)

tasksByProject(projectId)

task(id)

Mutations

Create Organization

Create Project

Create Task

Update Task

Add Task Comment

Delete Project

Delete Task

🧩 Endpoints
URL	Description
http://127.0.0.1:8000/graphql	GraphQL Playground
Frontend URL	http://localhost:5173/
🛠️ Backend Setup (Django)
1️⃣ Navigate to backend folder
cd SoftwareEngineerTask/backend

2️⃣ Create virtual environment
python -m venv venv

3️⃣ Activate Venv
venv\Scripts\activate

4️⃣ Install dependencies
pip install django graphene-django django-cors-headers

5️⃣ Run migrations
python manage.py makemigrations
python manage.py migrate

6️⃣ Run backend server
python manage.py runserver

🔥 GraphQL Playground

Open:
👉 http://127.0.0.1:8000/graphql

🖥️ Frontend Setup (React + Apollo Client)
1️⃣ Navigate
cd SoftwareEngineerTask/frontend

2️⃣ Install dependencies
npm install
npm install @apollo/client graphql
npm install react-router-dom

3️⃣ Start frontend
npm run dev

🌐 Frontend URL

👉 http://localhost:5173/

📌 Frontend Pages Implemented
Page	Path	Description
Dashboard	/	Shows all projects
Task List	/project/:id	Lists tasks of a project
Task Details	/task/:id	Full details + comments
Create Task	/project/:id/create-task	Add new task
Edit Task	/task/:id/edit	Edit existing task
📂 Folder Structure
SoftwareEngineerTask/
│
├── backend/
│   ├── backend/
│   ├── projectapp/
│   │   ├── models.py
│   │   ├── schema.py
│   │   ├── migrations/
│
└── frontend/
    ├── src/
    │   ├── apollo.ts
    │   ├── pages/
    │   │   ├── ProjectDashboard.tsx
    │   │   ├── TaskListPage.tsx
    │   │   ├── TaskDetails.tsx
    │   │   ├── CreateTaskPage.tsx
    │   │   ├── EditTaskPage.tsx

✔️ How the System Works
1. Dashboard

Loads projects using:

query Projects($slug: String!)

2. Task List Page

Loads tasks from:

query GetTasks($projectId: Int!)

3. Task Details

Loads complete task info + comment list

4. Create Task

Mutation:

mutation CreateTask(...)

5. Add Comment

Mutation:

mutation AddTaskComment(...)

6. Edit Task

Mutation:

mutation UpdateTask(...)

7. Delete Project / Delete Task

Both implemented in backend mutations.

🏁 Final Notes

This project satisfies all requirements from the PDF:
✔ CRUD Projects
✔ CRUD Tasks
✔ Comments System
✔ GraphQL Queries & Mutations
✔ Frontend connected with Apollo Client
✔ Full working interface