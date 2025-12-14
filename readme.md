# MERN Authentication Starter

This is a starter app for a MERN stack application with authentication. This is for a SPA (Single Page Application) workflow that uses the [Vite](https://vite.dev) Build tool. This authentication workflow is based off of my [MERN Stack From Scratch | eCommerce](https://www.traversymedia.com/mern-stack-from-scratch) course.

MERN Auth + Task Management

This project is a MERN stack application with authentication, role-based access, and a simple task management system.

Features

Backend API with Express & MongoDB

JWT authentication stored in HTTP-only cookie

Routes for:

Register, Login, Logout

Get Profile, Update Profile

Admin-only routes (role-based access)

Task CRUD: Create, Read, Update, Delete tasks

React frontend to:

Register, Login, Logout

View & Update Profile

View & Manage Tasks

React Bootstrap UI library

React Toastify notifications for feedback

Prerequisites

Node.js installed (v18+ recommended)

MongoDB database (Atlas or local)

Postman (for API testing)

Env Variables

Rename .env.example to .env and update:

NODE_ENV=development
PORT=5002
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret


MONGO_URI → MongoDB connection string

JWT_SECRET → Secret key for JWT token

Install Dependencies
# Install backend dependencies
npm install

# Install frontend dependencies
cd frontend
npm install

Running the App
# Run frontend & backend concurrently
npm run dev

# Run backend only
npm run server


Backend will run on http://localhost:5002

Frontend will run on http://localhost:3000

Postman Instructions

Import Collection: (Optional) export your Postman collection for all APIs

Base URL: http://localhost:5002/api

Auth Routes:

Register: POST /users

{
  "name": "Admin User",
  "email": "admin@test.com",
  "password": "123456",
  "role": "admin"
}


Login: POST /users/auth

{
  "email": "admin@test.com",
  "password": "123456"
}


Returns user info + sets JWT cookie

Logout: POST /users/logout

Profile Routes (Protected — include JWT cookie automatically if using Postman):

GET /users/profile → Get logged-in user

PUT /users/profile → Update logged-in user

Task Routes (Protected):

GET /tasks → Get all tasks for logged-in user

POST /tasks → Create new task

GET /tasks/:id → Get single task

PUT /tasks/:id → Update task

DELETE /tasks/:id → Delete task

Admin-only Routes (Protected, role=admin)

Any route you protect with adminOnly middleware

Note: JWT is stored in an HTTP-only cookie, Postman automatically handles this if cookies are enabled.

Build & Deploy
# Create production build of frontend
cd frontend
npm run build


Serve frontend from backend if needed in production