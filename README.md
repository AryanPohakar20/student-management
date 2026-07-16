# Student Management System

A full-stack student management application built with **React**, **Vite**, **Express**, and **MongoDB**. The project supports user authentication (signup and login) and complete CRUD operations for managing students.

---

## 📂 Project Structure

```
connections/
├── backend/
│   ├── controllers/      # Request handlers for Authentication and Students
│   ├── models/           # Mongoose schemas (User, Student)
│   ├── routes/           # Express router endpoints
│   ├── db.js             # Database connection configuration
│   ├── server.js         # Backend server entry point (Port 5001)
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── assets/       # Static assets
│   │   ├── App.jsx       # Main application layout and student logic
│   │   ├── login.jsx     # Login form component
│   │   ├── signup.jsx    # Signup form component
│   │   └── index.css     # Styling
│   ├── index.html
│   └── package.json
└── README.md             # Project documentation
```

---

## 🛠️ Technology Stack

- **Frontend**:
  - React (v19)
  - Vite (v8)
  - Axios (for API requests)
  - Vanilla CSS

- **Backend**:
  - Node.js & Express (v5)
  - MongoDB & Mongoose (for data modeling)
  - Bcrypt (for secure password hashing)
  - CORS

---

## ⚡ Features

### 1. User Authentication
* Secure registration using bcrypt password hashing.
* Login credentials validation.
* UI switching between Login, Signup, and Student Dashboard.

### 2. Student CRUD Operations
* **Add Student**: Automatic incremental ID generation.
* **View Students**: Displays Name, Age, Major, Email, Type (Enterprise, Institute, Candidate), and College/Tenant.
* **Update Student**: Form fills automatically to update any field.
* **Delete Student**: Deletes from database.
* **Filter**: Dynamically filter students by type (All, Enterprise, Institute, Candidate).

---

## 🚀 Getting Started

### 📋 Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed.

### 1. Set Up the Backend
1. Open a terminal and navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the backend server:
   ```bash
   node server.js
   ```
   *The server runs by default on **http://localhost:5001**.*

### 2. Set Up the Frontend
1. Open a new terminal and navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   *Vite runs by default on **http://localhost:5173** (or **http://localhost:5174** if port is occupied).*

---

## 🌐 API Reference

### Auth Endpoints (`/auth`)
* `POST /auth/signup` - Registers a new user. Expects `{ name, email, password }`.
* `POST /auth/login` - Authenticates user. Expects `{ email, password }`.

### Student Endpoints (`/students`)
* `GET /students?type=<filter>` - Fetches all students or filtered students.
* `POST /students` - Creates a new student record (calculates the next incremental `id` automatically). Expects `{ name, age, major, email, type, college }`.
* `PUT /students/:id` - Updates an existing student record by ID.
* `DELETE /students/:id` - Deletes a student record by ID.
