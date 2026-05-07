# Fourth - Backend (Node.js / Express) Projects

A collection of backend projects demonstrating Node.js, Express.js, MongoDB, and full-stack development concepts.

---

## Prerequisites

- **Node.js** (v18 or higher) — [Download](https://nodejs.org/)
- **MongoDB** (only for `38.js`) — [Download](https://www.mongodb.com/try/download/community)

---

## How to Install Dependencies

```bash
cd backend
npm install
```

This installs: `express`, `cors`, `mongoose`

---

## Projects

### 34.js — Basic Express Server
```bash
node 34.js
# Server starts on http://localhost:3000
```

### 35.js — Express Routing (GET Routes)
```bash
node 35.js
# Routes: /  /about  /contact
```

### 36.js — Student CRUD API (In-Memory)
```bash
node 36.js
# GET/POST/PUT/DELETE on http://localhost:3000/students
# Use Postman or Thunder Client to test
```

### 37.js — Product CRUD API (In-Memory)
```bash
node 37.js
# GET/POST/PUT/DELETE on http://localhost:3000/products
# Use Postman or Thunder Client to test
```

### 38.js — Express + MongoDB Connection
```bash
# Start MongoDB first: mongod
node 38.js
# GET http://localhost:3000/ -> "MongoDB Connected Successfully"
```

### 39 — Full-Stack Student Management (Backend + React Frontend)

**Step 1: Run the Backend**
```bash
node 39_backend.js
# API runs on http://localhost:3000
```

**Step 2: Set up the React Frontend**
```bash
# In a NEW terminal, outside the backend folder:
npm create vite@latest student-app -- --template react
cd student-app
npm install
npm install axios
```

**Step 3: Replace `src/App.jsx`**
Copy the code from `39_frontend.js` (everything below the comment block) and paste it into `student-app/src/App.jsx`.

**Step 4: Run the Frontend**
```bash
npm run dev
# Opens on http://localhost:5173
```

> **Note:** Both backend (port 3000) and frontend (port 5173) must be running simultaneously.

---

## Testing API Routes

Use **Postman**, **Thunder Client** (VS Code extension), or **curl** to test API endpoints.

Example POST request body (JSON):
```json
{
  "name": "John",
  "branch": "CSE"
}
```
