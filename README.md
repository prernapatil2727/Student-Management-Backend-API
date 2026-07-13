
# 🚀 Student Management Backend API

A simple RESTful API built using **Node.js** and **Express.js** to manage student records.

## ✨ Features
- 📄 Get all students
- ➕ Add a new student
- ✅ Input validation
- 📦 JSON request & response

## 🛠️ Tech Stack
- Node.js
- Express.js
- JavaScript

## 📂 Project Structure
```
Student-Management-Backend-API/
│── server.js
│── package.json
│── package-lock.json
│── README.md
```

## 🚀 Run the Project

```bash
npm install
node server.js
```

Server runs at:

```
http://localhost:3000
```

## 📌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Check server status |
| GET | `/students` | Get all students |
| POST | `/students` | Add a new student |

### Sample Request

```json
{
  "name": "Prerna",
  "email": "prerna@gmail.com"
}
```

### Sample Response

```json
{
  "message": "Student added successfully!",
  "student": {
    "id": 1,
    "name": "Prerna",
    "email": "prerna@gmail.com"
  }
}
```

## 🎯 Learning Outcomes
- REST API Development
- Express.js
- HTTP Methods (GET & POST)
- JSON Handling
- Input Validation

## 👩‍💻 Author
**Prerna Patil**

⭐ *If you like this project, don't forget to star the repository!*
