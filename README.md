# Mini Project Management System

A full-stack Project & Task Management system built using:

- Django + GraphQL (Backend)
- React + Apollo Client (Frontend)

Supports Organizations → Projects → Tasks → Comments with full CRUD + GraphQL integration.

---

## Features Implemented

### Backend (Django + Graphene-Django)
- Organization Model  
- Project Model  
- Task Model  
- Task Comments Model  
- GraphQL Schema

### Queries
- projectsByOrg(slug)
- project(id)
- tasksByProject(projectId)
- task(id)

### Mutations
- Create Organization
- Create Project
- Create Task
- Update Task
- Add Task Comment
- Delete Project
- Delete Task

---

## Endpoints

| URL | Description |
|------|-------------|
| http://127.0.0.1:8000/graphql | GraphQL Playground |
| http://localhost:5173/ | React Frontend |

---

# Backend Setup (Django + GraphQL)

### 1. Navigate to backend
```bash
cd SoftwareEngineerTask/backend

---



2. Create virtual environment
python -m venv venv

3. Activate
venv\Scripts\activate

4. Install dependencies
pip install django graphene-django django-cors-headers

5. Apply migrations
python manage.py makemigrations
python manage.py migrate

6. Start backend
python manage.py runserver

GraphQL Playground

Open: http://127.0.0.1:8000/graphql

Frontend Setup (React + Apollo Client)
1. Navigate
cd SoftwareEngineerTask/frontend

2. Install dependencies
npm install
npm install @apollo/client graphql
npm install react-router-dom

3. Run frontend
npm run dev

Frontend URL

http://localhost:5173/

Frontend Pages
Page	Path	Description
Dashboard	/	Shows all projects
Task List	/project/:id	Lists tasks of a project
Task Details	/task/:id	Full details + comments
Create Task	/project/:id/create-task	Add new task
Edit Task	/task/:id/edit	Edit existing task


Folder Structure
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


System Flow
1. Dashboard

Uses: query Projects($slug: String!)

2. Task List Page

Uses: query GetTasks($projectId: Int!)

3. Task Details

Loads task + comments

4. Create Task

Uses: mutation CreateTask(...)

5. Add Comment

Uses: mutation AddTaskComment(...)

6. Edit Task

Uses: mutation UpdateTask(...)

7. Delete Project / Task

Backend mutations implemented