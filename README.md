# Contacts Manager – CRUD Web Application


![alt text](image.png)
![alt text](image-2.png)
![alt text](image-1.png)
![alt text](image-3.png)

A simple full-stack web application to manage contacts with Create, Read, Update, and Delete (CRUD) functionality.

This project is built as part of a Web Developer assignment and demonstrates clean API design, validation, error handling, and persistent storage.

---

## 🚀 Features

### Must-Have
- Create a new contact (Name, Email, Phone)
- View list of contacts
- View contact details
- Update existing contact
- Delete contact
- Email uniqueness validation
- Email format and phone length validation
- Clear error messages (e.g., "Email already exists")
- Persistent storage using SQLite
- Clean and simple UI (table + form)

### Bonus (Optional / Implemented if applicable)
- Search contacts by name or email
- Sorting by name or email
- Pagination
- Authentication (JWT)
- Unit / Integration tests
- Docker support

---

## 🛠 Tech Stack

### Backend
- Node.js
- Express.js
- SQLite
- express-validator

### Frontend
- React.js
- HTML5 / CSS3
- tailwind css
- Axios

### Testing (Optional)
- Jest
- Supertest

---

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

## 🔗 API Endpoints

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

npm install -D tailwindcss@3 postcss autoprefixer
npx tailwindcss init -p

Includes basic tests for:

Creating a contact

Duplicate email validation

Fetching contacts list

⚠️ Error Handling

Duplicate email returns:

{ "error": "Email already exists" }


Validation errors return clear messages for:

Invalid email format

Missing required fields

Invalid phone length




5️⃣ Start Frontend Server
npm run dev

backend also with same comand