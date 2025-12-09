# Full-Stack Todo App

A full-stack todo application with a backend API built with Node.js and Express.js, and a frontend interface built with React.js and Redux Toolkit. Both frontend and backend are implemented using TypeScript.

## Features

- Create, read, update, and delete todo items
- Assign categories to todo items
- View todos grouped by categories
- Mark todos as complete or incomplete
- Filter todos by completion status (all, active, completed)
- Sort todos by due date or creation date
- Create new categories for organizing todo items

## Tech Stack

### Backend
- Node.js
- Express.js
- TypeScript
- In-memory database

### Frontend
- React.js
- Redux Toolkit
- TypeScript
- Vite

## Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)

## Setup and Installation

### Backend Setup

1. Navigate to the backend directory:
   ```
   cd backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Build the project:
   ```
   npm run build
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```
   cd frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Build the project:
   ```
   npm run build
   ```

## Running the Application

### Development Mode

To run both the backend and frontend in development mode simultaneously:

1. From the root directory, run:
   ```
   npm run dev
   ```

This will start:
- Backend server on http://localhost:3001
- Frontend development server on http://localhost:3000

### Production Mode

To run the application in production mode:

1. Build both frontend and backend:
   ```
   npm run build
   ```

2. Start the backend server:
   ```
   npm run start:server
   ```

3. Start the frontend server:
   ```
   npm run start:client
   ```

The application will be available at http://localhost:3000.

## API Endpoints

### Todos

- `GET /api/todos` - Get all todos
- `GET /api/todos/:id` - Get a specific todo by ID
- `POST /api/todos` - Create a new todo
- `PUT /api/todos/:id` - Update a todo
- `DELETE /api/todos/:id` - Delete a todo
- `GET /api/todos/category/:categoryId` - Get todos by category

### Categories

- `GET /api/categories` - Get all categories
- `GET /api/categories/:id` - Get a specific category by ID
- `POST /api/categories` - Create a new category
- `PUT /api/categories/:id` - Update a category
- `DELETE /api/categories/:id` - Delete a category
