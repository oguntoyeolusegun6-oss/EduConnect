# 🚀 Quick Start Guide - Connect EduConnect App to MySQL Database

## Prerequisites Checklist
- ✅ MySQL Workbench installed
- ✅ MySQL database `educonnect_db` created with all tables
- ✅ Node.js 18+ installed
- ✅ React Native app ready

## Step 1: Setup Backend Server (5 minutes)

### 1.1 Navigate to backend folder
```bash
cd backend
```

### 1.2 Install dependencies
```bash
npm install
```

### 1.3 Create .env file
Copy `.env.example` to `.env` and update with your MySQL credentials:
```bash
cp .env.example .env
```

Edit `.env`:
```env
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_NAME=educonnect_db
DB_USER=root
DB_PASSWORD=YOUR_MYSQL_PASSWORD_HERE
DB_CONNECTION_LIMIT=10
```

### 1.4 Start the backend server
```bash
npm run dev
```

You should see:
```
✅ Database connected successfully
🚀 EduConnect API Server
📡 Server running on http://localhost:3000
```

## Step 2: Get Your Computer's IP Address

### On Windows:
```bash
ipconfig
```
Look for **IPv4 Address** (e.g., `192.168.1.100`)

### On Mac/Linux:
```bash
ifconfig
```
or
```bash
ip addr
```
Look for **inet** address (e.g., `192.168.1.100`)

## Step 3: Update React Native App Configuration

### 3.1 Open `/src/config/api.ts`

### 3.2 Update the IP address
Change this line:
```typescript
? 'http://192.168.1.100:3000/api' // <-- Change to YOUR IP address
```

Example:
```typescript
export const API_BASE_URL = __DEV__
  ? 'http://192.168.1.105:3000/api' // Your actual IP
  : 'https://your-production-api.com/api';
```

## Step 4: Test the Connection

### 4.1 Test backend health from browser
Open: `http://localhost:3000/api/health`

You should see:
```json
{
  "status": "OK",
  "message": "EduConnect API server is running",
  "timestamp": "2025-..."
}
```

### 4.2 Restart your React Native app
```bash
# In your main project directory
bun start --reset-cache
```

## Step 5: How Data Flows Now

### Before (Local Storage Only):
```
React Native App → Zustand State → AsyncStorage
```

### After (With Database):
```
React Native App → Zustand State → API Service → Backend Server → MySQL Database
                      ↓                                              ↓
                  AsyncStorage (cache)                         Permanent Storage
```

## Step 6: Testing the Integration

### Create a teacher account:
1. Open your app
2. Select "Teacher" role
3. Enter name and email
4. Click "Get Started"

### Check if it's in the database:
```sql
-- In MySQL Workbench
SELECT * FROM users WHERE role = 'teacher';
```

You should see your new teacher!

## Common Issues & Solutions

### ❌ "Network Error" in app
**Solution**:
- Ensure backend server is running (`npm run dev` in backend folder)
- Check that your phone/emulator is on the same WiFi network
- Verify IP address in `/src/config/api.ts`
- Try disabling firewall temporarily

### ❌ "Database connection failed"
**Solution**:
- Check MySQL is running (open MySQL Workbench)
- Verify `.env` credentials are correct
- Ensure `educonnect_db` database exists

### ❌ "Cannot GET /api/..."
**Solution**:
- Ensure backend server restarted after code changes
- Check backend terminal for errors
- Verify endpoint URL is correct

### ❌ App still uses local storage
**Solution**:
- Clear app data/cache
- Restart with `bun start --reset-cache`
- Check that API calls are being made (see network tab in debugger)

## Next Steps

After successful connection:

1. **Test all features:**
   - Create teacher account → Check database
   - Create course → Check database
   - Enroll student → Check database

2. **Monitor backend logs:**
   - Watch terminal where backend is running
   - See API requests in real-time

3. **View data in MySQL:**
   ```sql
   -- See all users
   SELECT * FROM users;

   -- See all courses
   SELECT * FROM courses;

   -- See enrollments with details
   SELECT
     u.name as student_name,
     c.title as course_title,
     e.payment_status
   FROM enrollments e
   JOIN users u ON e.student_id = u.id
   JOIN courses c ON e.course_id = c.id;
   ```

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    React Native App (Expo)                  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              UI Screens (Teacher/Student)             │  │
│  └────────────────────────┬─────────────────────────────┘  │
│                            │                                 │
│  ┌────────────────────────▼─────────────────────────────┐  │
│  │           Zustand State Management + AsyncStorage     │  │
│  └────────────────────────┬─────────────────────────────┘  │
│                            │                                 │
│  ┌────────────────────────▼─────────────────────────────┐  │
│  │          Database Service (API Calls via Axios)       │  │
│  └────────────────────────┬─────────────────────────────┘  │
└───────────────────────────┼─────────────────────────────────┘
                            │ HTTP/REST API
                            │
┌───────────────────────────▼─────────────────────────────────┐
│              Backend Server (Node.js + Express)             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │         Routes → Controllers → Database Queries       │  │
│  └────────────────────────┬─────────────────────────────┘  │
└───────────────────────────┼─────────────────────────────────┘
                            │ MySQL Connection
                            │
┌───────────────────────────▼─────────────────────────────────┐
│                  MySQL Database (educonnect_db)             │
│     Tables: users, courses, enrollments, materials, etc.    │
└─────────────────────────────────────────────────────────────┘
```

## Folder Structure

```
/home/user/workspace/
├── src/
│   ├── config/
│   │   └── api.ts                 ← API base URL configuration
│   ├── services/
│   │   └── database-service.ts    ← All API calls
│   └── state/
│       └── appStore.ts             ← Will be updated to use API
│
└── backend/                        ← NEW! Backend server
    ├── config/
    │   └── database.js             ← MySQL connection
    ├── controllers/                ← Business logic
    │   ├── userController.js
    │   ├── courseController.js
    │   ├── enrollmentController.js
    │   ├── materialController.js
    │   ├── meetingController.js
    │   └── libraryController.js
    ├── routes/                     ← API endpoints
    │   ├── users.js
    │   ├── courses.js
    │   ├── enrollments.js
    │   ├── materials.js
    │   ├── meetings.js
    │   └── library-files.js
    ├── .env                        ← Database credentials
    ├── .env.example
    ├── server.js                   ← Main server file
    └── package.json
```

## You're All Set! 🎉

Your EduConnect app is now connected to MySQL database. All teacher, student, course, and enrollment data will be permanently stored.
