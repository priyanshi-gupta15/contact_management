# Contacts Manager – CRUD Web Application


![alt text](image.png)
![alt text](image-2.png)
![alt text](image-1.png)
![alt text](image-3.png)

A simple full-stack web application to manage contacts with Create, Read, Update, and Delete (CRUD) functionality.

This project is built as part of a Web Developer assignment and demonstrates clean API design, validation, error handling, and persistent storage.

---

## Features
✅ Core Features

Create a new contact (Name, Email, Phone)

View all contacts in a paginated list

Update existing contacts

Delete contacts with confirmation modal

Email uniqueness validation

Email format & phone length validation

Clear error messages (e.g. “Email already exists”)

Persistent storage using SQLite

Clean and user-friendly UI (Form + Table)

## ⭐ Bonus / Advanced Features

Search contacts by name or email

Pagination for large datasets

JWT-based Authentication (Login required)

Toast notifications for user feedback

Modular frontend & backend structure

Ready for Docker / CI extension

## Tech Stack
🔙 Backend

Node.js

Express.js

SQLite

JSON Web Token (JWT)

bcryptjs

express-validator

🎨 Frontend

React.js (Vite)

Tailwind CSS

Axios

react-hot-toast

🧪 Testing (Optional / Extendable)

Jest

Supertest

## 📁 Project Structure

contacts-manager/
│
├── backend/
│ ├── src/
│ │ ├── controllers/
│ │ ├── routes/
│ │ ├── models/
│ │ ├── db/
│ │ ├── middleware/
│ │ └── app.js
│ └── package.json
│
├── frontend/
│ ├── src/
│ │ ├── components/
│ │ ├── services/
│ │ └── App.jsx
│ └── package.json
│
├── README.md
└── .gitignore


---

## Authentication

JWT-based authentication implemented

Login required to access contacts

Token stored in localStorage

Backend routes protected using middleware

Demo Credentials
Email: admin@seekho.com
Password: password123

##  API Endpoints

Base URL: `/api/contacts`

| Method | Endpoint | Description |
|------|---------|-------------|
| POST | `/api/contacts` | Create a new contact |
| GET | `/api/contacts` | Get all contacts |
| GET | `/api/contacts/:id` | Get contact by ID |
| PUT | `/api/contacts/:id` | Update contact |
| PATCH | `/api/contacts/:id` | Partial update (optional) |
| DELETE | `/api/contacts/:id` | Delete contact |

---

## 🗄 Database Schema (SQLite)

```sql
CREATE TABLE contacts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(200) NOT NULL UNIQUE,
  phone VARCHAR(25) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


## Setup & Run Instructions

1️⃣ Clone the Repository
```bash 
git clone <repository-url>
cd contacts-manager ```

2️⃣ Backend Setup

cd backend
```bash
npm install
npm start ```


Backend runs on:

http://localhost:5000

3️⃣ Frontend Setup
```bash
cd frontend
npm install
npm run dev ```


Frontend runs on:

http://localhost:3000

🧪 Testing (Optional)
```bash
npm test
```

 Tailwind CSS Setup (Important)

This project uses Tailwind CSS v3 for maximum stability and compatibility with Vite.

Install Tailwind v3 with PostCSS:
```bash
npm install -D tailwindcss@3 postcss autoprefixer
npx tailwindcss init -p
```

Includes basic tests for:

Creating a contact

Duplicate email validation

Fetching contacts list


## ⚠️ Error Handling

Duplicate email returns:
```json
{ "error": "Email already exists" }
```


Validation errors return clear messages for:

Invalid email format

Missing required fields

Invalid phone length


## Future Improvements

Role-based authentication

Refresh tokens

Advanced filtering & sorting

Docker & CI pipeline

Production deployment

## Author

Priyanshi Gupta
Frontend / Full-Stack Developer
Skilled in React, Node.js, APIs, and system design