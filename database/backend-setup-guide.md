# Backend Server Setup Guide

## Overview
This guide will help you create a Node.js + Express backend server to connect your React Native app to MySQL.

## Prerequisites
- Node.js 18+ installed
- MySQL database setup complete
- Basic knowledge of Express.js

## Step 1: Create Backend Project

```bash
# Create a new directory for your backend
mkdir educonnect-backend
cd educonnect-backend

# Initialize Node.js project
npm init -y

# Install dependencies
npm install express mysql2 cors dotenv body-parser
npm install --save-dev nodemon
```

## Step 2: Project Structure

```
educonnect-backend/
├── .env
├── .gitignore
├── package.json
├── server.js
├── config/
│   └── database.js
├── routes/
│   ├── users.js
│   ├── courses.js
│   ├── materials.js
│   ├── meetings.js
│   └── enrollments.js
└── controllers/
    ├── userController.js
    ├── courseController.js
    ├── materialController.js
    ├── meetingController.js
    └── enrollmentController.js
```

## Step 3: Configuration Files

### `.env` File
```env
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_NAME=educonnect_db
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_CONNECTION_LIMIT=10
```

### `.gitignore`
```
node_modules/
.env
*.log
.DS_Store
```

### `package.json` Scripts
```json
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  }
}
```

## Step 4: Database Connection (`config/database.js`)

```javascript
const mysql = require('mysql2');
require('dotenv').config();

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  connectionLimit: process.env.DB_CONNECTION_LIMIT,
  waitForConnections: true,
  queueLimit: 0
});

const promisePool = pool.promise();

module.exports = promisePool;
```

## Step 5: Main Server File (`server.js`)

```javascript
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
app.use('/api/users', require('./routes/users'));
app.use('/api/courses', require('./routes/courses'));
app.use('/api/materials', require('./routes/materials'));
app.use('/api/meetings', require('./routes/meetings'));
app.use('/api/enrollments', require('./routes/enrollments'));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'EduConnect API is running' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
```

## Step 6: Sample Routes and Controllers

### `routes/users.js`
```javascript
const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

router.post('/', userController.createUser);
router.get('/', userController.getAllUsers);
router.get('/:id', userController.getUserById);
router.get('/teacher-code/:code', userController.getUserByTeacherCode);
router.put('/:id', userController.updateUser);
router.delete('/:id', userController.deleteUser);

module.exports = router;
```

### `controllers/userController.js`
```javascript
const db = require('../config/database');

// Create new user
exports.createUser = async (req, res) => {
  try {
    const { id, name, email, role, teacherCode, assignedTeacherId } = req.body;
    const now = Date.now();

    const [result] = await db.query(
      'INSERT INTO users (id, name, email, role, teacher_code, assigned_teacher_id, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [id, name, email, role, teacherCode || null, assignedTeacherId || null, now, now]
    );

    res.status(201).json({ message: 'User created', userId: id });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};

// Get all users
exports.getAllUsers = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM users');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get user by ID
exports.getUserById = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM users WHERE id = ?', [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get user by teacher code
exports.getUserByTeacherCode = async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM users WHERE teacher_code = ? AND role = ?',
      [req.params.code, 'teacher']
    );
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Teacher not found' });
    }
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update user
exports.updateUser = async (req, res) => {
  try {
    const { name, email } = req.body;
    const now = Date.now();

    await db.query(
      'UPDATE users SET name = ?, email = ?, updated_at = ? WHERE id = ?',
      [name, email, now, req.params.id]
    );

    res.json({ message: 'User updated' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete user
exports.deleteUser = async (req, res) => {
  try {
    await db.query('DELETE FROM users WHERE id = ?', [req.params.id]);
    res.json({ message: 'User deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
```

## Step 7: Running the Backend

```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

## Step 8: Testing the API

Use Postman or curl to test:

```bash
# Health check
curl http://localhost:3000/api/health

# Create a teacher
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "id": "teacher_123",
    "name": "John Teacher",
    "email": "john@teacher.com",
    "role": "teacher",
    "teacherCode": "ABC123"
  }'

# Get user by teacher code
curl http://localhost:3000/api/users/teacher-code/ABC123
```

## Step 9: Update React Native App

Install axios in your React Native app:
```bash
bun add axios
```

Create an API service file (`src/api/database-service.ts`):
```typescript
import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// User endpoints
export const userService = {
  create: (userData: any) => api.post('/users', userData),
  getAll: () => api.get('/users'),
  getById: (id: string) => api.get(`/users/${id}`),
  getByTeacherCode: (code: string) => api.get(`/users/teacher-code/${code}`),
  update: (id: string, userData: any) => api.put(`/users/${id}`, userData),
  delete: (id: string) => api.delete(`/users/${id}`),
};

// Course endpoints
export const courseService = {
  create: (courseData: any) => api.post('/courses', courseData),
  getAll: () => api.get('/courses'),
  getById: (id: string) => api.get(`/courses/${id}`),
  getByTeacherId: (teacherId: string) => api.get(`/courses/teacher/${teacherId}`),
  getByCourseCode: (code: string) => api.get(`/courses/course-code/${code}`),
  update: (id: string, courseData: any) => api.put(`/courses/${id}`, courseData),
  delete: (id: string) => api.delete(`/courses/${id}`),
};

// Add more services as needed...
```

## Important Security Notes

⚠️ **For Production:**

1. **Add Authentication:**
   - Implement JWT tokens
   - Use bcrypt for password hashing
   - Add middleware for protected routes

2. **Input Validation:**
   - Use express-validator
   - Sanitize all user inputs
   - Validate data types

3. **Rate Limiting:**
   - Add express-rate-limit
   - Prevent DDoS attacks

4. **HTTPS:**
   - Use SSL certificates
   - Never send passwords over HTTP

5. **Environment Variables:**
   - Never commit .env files
   - Use strong database passwords
   - Rotate credentials regularly

## Deployment Options

- **Heroku** - Easy deployment
- **AWS EC2** - Full control
- **DigitalOcean** - Simple VPS
- **Railway** - Modern platform
- **Render** - Free tier available

## Next Steps

1. Complete all route files (courses, materials, meetings, enrollments)
2. Add authentication middleware
3. Implement error handling
4. Add request validation
5. Write API documentation
6. Deploy to cloud server
7. Update React Native app to use API instead of local storage
