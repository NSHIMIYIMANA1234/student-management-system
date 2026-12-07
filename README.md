# Student Management System

A small multi-page web application for a DevOps CI/CD individual project.

## Pages
- Dashboard: overview and recent student records
- Students: view and delete registered students
- Register Student: add a student
- Courses: view the available courses

## Features
- Add, view and delete student records
- Display total student count
- Simple responsive navigation

## Requirements
- Node.js 22 or later
- npm

## Run locally
```bash
npm install
npm start
```
Open http://localhost:3002

## Run tests
```bash
npm test
```

## Build and run with Docker
```bash
docker build -t student-management-system:v1 .
docker run --rm -p 3002:3002 student-management-system:v1
```

## API endpoints
- `GET /api/students` - list students
- `POST /api/students` - add a student (JSON: name, email, course)
- `DELETE /api/students/:id` - delete a student

## Important note
This starter version stores student records in application memory. The sample records reset when the application restarts. Do not use real or sensitive student information.
