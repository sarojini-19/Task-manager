# Task Management Web Application

This repository contains a full-stack task management application built with React, Node.js, Express, and MongoDB.

## Structure

- `frontend/` - React application
- `backend/` - Express API server

## Backend Setup

1. Navigate to `backend` folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file using `.env.example` and provide:
   - `MONGO_URI`
   - `JWT_SECRET`
4. Start backend server:
   ```bash
   npm run dev
   ```

## Frontend Setup

1. Navigate to `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start frontend:
   ```bash
   npm start
   ```

## API Endpoints

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user profile
- `POST /api/tasks` - Create task
- `GET /api/tasks` - Get all tasks
- `GET /api/tasks/stats` - Get task statistics
- `GET /api/tasks/:id` - Get task by ID
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

## Notes

- Uses JWT auth for protected routes
- Supports task search, filtering, and CRUD operations
- Responsive design with Bootstrap
