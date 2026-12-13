-------- Student Task Manager --------
# Description
A full-stack web application that allows students to manage their daily tasks. Users can add, view, edit, and delete tasks. It includes a chart showing completed vs pending tasks.

# Folder Structure
student-task-manager/ (backend: server.js, routes/tasks.js, models/Task.js; frontend: package.json, src/App.js, src/TaskList.js, src/components/AddTaskForm.js, src/components/TaskCard.js, src/components/TaskChart.js)

-------- Setup Instructions --------
# Backend
Open terminal and navigate to backend folder: cd student-task-manager/backend
Install dependencies: npm install
Make sure MongoDB is running locally (default port 27017).
Start the server: node server.js
Backend runs at: http://localhost:5000

# Frontend
Open another terminal and navigate to frontend folder: cd student-task-manager/frontend
Install dependencies: npm install
Start the frontend: npm start
Open browser at: http://localhost:3000

-------- Features --------
Add new tasks
View all tasks
Edit/update tasks
Delete tasks
Filter tasks by status
Chart showing completed vs pending tasks