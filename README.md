🌐 Live Frontend Dashboard 

Frontend URL:
https://hrms-frontend-chi.vercel.app

The HRMS Lite Frontend Dashboard is deployed on Vercel and connected to the FastAPI backend.

It provides two main interfaces:

👤 Admin Panel (email:admin1@gmail.com,admin2@gmail.com,admin3@gmail.com ,password:12345 )

Manage employees

View dashboard statistics

Track employee attendance

Manage HR data

🧑‍💼 Employee Panel

Login as employee

Mark daily attendance

View attendance records

🧪 Demo Usage

To test the system in real-time:

Open the dashboard normally in your browser → Login as Admin

Open the same dashboard in Incognito Mode → Login as Employee

This simulates Admin + Employee interaction simultaneously using the same system.

Frontend Dashboard:
https://hrms-frontend-chi.vercel.app

Backend API:
https://hrms-backend-47qq.onrender.com

API Docs (Swagger):
https://hrms-backend-47qq.onrender.com/docs

# Features

* Role Based Routing (Admin / Employee)
* JWT Authentication Support
* Admin Dashboard
* Employee Attendance System
* Attendance Calendar
* Material UI Admin Layout
* Sidebar Navigation
* Theme Toggle Support
* Protected Routes

---

# Tech Stack

Frontend Framework

* React
* React Router DOM

UI Library

* Material UI (MUI)

API Communication

* Axios

State Management

* React Hooks
* Context API

---

# Project Structure

```
src/
│
├── pages/
│   ├── login.jsx
│   ├── signup.jsx
│   └── Attendance.jsx
│
├── scenes/
│   ├── dashboard/
│   ├── team/
│   ├── form/
│   ├── calendar/
│   └── attendance/
│
├── scenes/global/
│   ├── Sidebar.jsx
│   └── Topbar.jsx
│
├── Routes/
│   └── RoleRoute.jsx
│
├── theme/
│   └── theme.js
│
├── App.js
└── index.js
```

---

# Routing System

The application uses **React Router DOM**.

Routes are divided into:

### Public Routes

```
/login
/signup
```

### Employee Routes

```
/attendance
```

Employee users can:

* Mark attendance
* View their attendance

---

### Admin Routes

```
/
/team
/form
/calendar
/calendar/:userId
```

Admin users can:

* Access dashboard
* View employees
* Manage attendance
* View attendance calendar

---

# Role Based Route Protection

The project uses **RoleRoute component** to protect routes based on user role.

Example

```
<Route
  path="/attendance"
  element={
    <RoleRoute role={"employee"}>
      <Attendance userId={localStorage.getItem("user_id")} />
    </RoleRoute>
  }
/>
```

Admin routes

```
<Route
  path="/*"
  element={
    <RoleRoute role={"admin"}>
      <Layout />
    </RoleRoute>
  }
/>
```

---

# Layout System

The application layout consists of:

```
Sidebar
Topbar
Main Content
```

Structure

```
Sidebar
   ↓
Topbar
   ↓
Page Content
```

Layout component

```
function Layout({ isSidebar, setIsSidebar })
```

Used to render:

* Dashboard
* Team
* Form
* Calendar

---

# Theme System

The UI supports **Light/Dark Theme** using Material UI.

Theme provider

```
<ColorModeContext.Provider>
<ThemeProvider theme={theme}>
```

Theme logic is implemented inside

```
src/theme.js
```

---

# Authentication Flow

```
Login Page
     ↓
API Request
     ↓
JWT Token Stored in LocalStorage
     ↓
RoleRoute verifies role
     ↓
Dashboard / Attendance Access
```

Stored values

```
localStorage

token
role
user_id
```

---

# Attendance Feature

Employee can:

* Check In
* Check Out
* View Attendance Calendar

Routes

```
/attendance
/calendar/:userId
```

Calendar shows attendance records.

---

# Installation

Clone repository

```
git clone https://github.com/your-username/hrms-frontend.git
cd hrms-frontend
```

Install dependencies

```
npm install
```

Run project

```
npm start
```

Application will start at

```
http://localhost:3000
```

---

# Backend API Connection

Backend URL

```
http://localhost:8000
```

Example API

```
POST /auth/login
POST /attendance/check-in
PUT /attendance/check-out/{attendance_id}
```

---

# Recommended Axios Setup

Create API instance

```
src/api/axios.js
```

Example

```
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000",
});

export default api;
```

---

# Deployment

Frontend can be deployed on:

* Vercel
* Netlify
* Render Static Sites

Build project

```
npm run build
```

---

# Future Improvements

* Redux Toolkit Integration
* Employee Profile Page
* Leave Management
* Notifications
* Charts and Analytics
* Mobile Responsive Layout

---

# Author

Mukesh Patanwar

FastAPI + React Developer
