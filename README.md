# Project Camp Backend

Project Camp Backend is a RESTful API built with Node.js, Express.js, and MongoDB that provides a complete backend solution for collaborative project management. The platform enables teams to manage projects, organize tasks and subtasks, collaborate through project notes, and control access using a role-based permission system.

## Overview

The application is designed to support project collaboration by providing secure authentication, project management, task tracking, member administration, file attachment handling, and note management. The backend follows a modular architecture and exposes a structured REST API for integration with web or mobile clients.

## Features

### Authentication and Authorization

* User registration and login
* Email verification workflow
* JWT-based authentication
* Access and refresh token management
* Password reset and recovery
* Change password functionality
* Role-based access control

### Project Management

* Create projects
* View project details
* Update project information
* Delete projects
* List user projects

### Team Management

* Add members to projects
* Remove project members
* Update member roles
* View project members

### Task Management

* Create, update, and delete tasks
* Assign tasks to project members
* Track task status
* Upload and manage task attachments

### Subtask Management

* Create subtasks
* Update completion status
* Delete subtasks

### Project Notes

* Create project notes
* Update notes
* Delete notes
* View project notes

### Monitoring

* Health check endpoint for service monitoring

## Technology Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* Bcrypt
* Multer
* Nodemailer
* Mailgen
* Express Validator

## User Roles

| Role          | Description                                          |
| ------------- | ---------------------------------------------------- |
| Admin         | Full access to projects, members, tasks, and notes   |
| Project Admin | Task and subtask management within assigned projects |
| Member        | Access project resources and update assigned work    |

## Task Status

* Todo
* In Progress
* Done

## API Modules

### Authentication

* Registration
* Login
* Logout
* Email Verification
* Password Reset
* Token Refresh

### Projects

* Project CRUD Operations
* Project Member Management
* Role Assignment

### Tasks

* Task CRUD Operations
* Task Assignment
* File Attachments
* Status Tracking

### Subtasks

* Subtask Creation
* Status Updates
* Subtask Removal

### Notes

* Note Creation
* Note Updates
* Note Removal

## Security

* JWT-based authentication
* Refresh token support
* Password hashing with Bcrypt
* Email verification workflow
* Password recovery mechanism
* Role-based authorization
* Request validation middleware
* Protected API routes

## Installation

```bash
git clone <repository-url>

cd project-camp-backend

npm install

npm run dev
```

## File Upload Support

Task attachments support:

* Multiple file uploads
* File metadata tracking
* MIME type validation
* File size tracking

## Project Structure

```text
src
├── controllers
├── models
├── routes
├── middlewares
├── validators
├── utils
├── db
├── public
│   └── images
├── app.js
└── index.js
```
