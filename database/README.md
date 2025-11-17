# Database Setup Instructions for EduConnect

## Prerequisites
- MySQL Workbench installed
- MySQL Server 8.0 or higher running
- Node.js backend server (you'll need to set this up separately)

## Step 1: Create Database in MySQL Workbench

1. Open MySQL Workbench
2. Connect to your local MySQL server
3. Open a new SQL tab
4. Run the following command to create the database:

```sql
CREATE DATABASE educonnect_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE educonnect_db;
```

5. Then execute the entire `schema.sql` file to create all tables

## Step 2: Database Configuration

The database connection details you'll need:

```
Host: localhost (or your MySQL server IP)
Port: 3306 (default MySQL port)
Database: educonnect_db
Username: root (or your MySQL username)
Password: [your MySQL password]
```

## Step 3: Environment Variables

You need to add these environment variables to your `.env` file:

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_NAME=educonnect_db
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_CONNECTION_LIMIT=10
```

## Step 4: Backend Server Setup

Since React Native cannot directly connect to MySQL, you need a backend server. Here are your options:

### Option A: Node.js + Express Backend (Recommended)
You'll need to create a separate Node.js server that:
- Connects to MySQL database
- Provides REST API endpoints
- Handles authentication and data operations

### Option B: Cloud Database Service
Use a cloud service like:
- **Supabase** (PostgreSQL with REST API) - Recommended for React Native
- **Firebase Realtime Database** - Easy to integrate
- **AWS RDS** with API Gateway
- **PlanetScale** (MySQL-compatible with HTTP API)

## Step 5: Install Required Packages

For the backend server, you'll need:
```bash
npm install mysql2 express cors dotenv
```

For the React Native app, you'll need:
```bash
bun add axios
```

## Database Schema Overview

### Tables Created:

1. **users** - Stores teachers and students
   - Primary key: id
   - Unique: email, teacher_code
   - Foreign key: assigned_teacher_id → users(id)

2. **courses** - All courses created by teachers
   - Primary key: id
   - Unique: course_code
   - Foreign key: teacher_id → users(id)

3. **library_files** - Teacher's personal file library
   - Primary key: id
   - Foreign key: teacher_id → users(id)

4. **course_materials** - Materials for each course
   - Primary key: id
   - Foreign keys: course_id → courses(id), library_file_id → library_files(id)

5. **meeting_sessions** - Live meeting sessions
   - Primary key: id
   - Foreign key: course_id → courses(id)

6. **enrollments** - Student enrollments in courses
   - Primary key: id
   - Foreign keys: student_id → users(id), course_id → courses(id)
   - Unique constraint: (student_id, course_id) - prevents duplicate enrollments

7. **library_file_usage** - Tracks which courses use which library files
   - Primary key: id
   - Foreign keys: library_file_id → library_files(id), course_id → courses(id)

## Indexes Created for Performance

- Email lookups (users)
- Teacher code lookups (users, courses)
- Course lookups by teacher
- Student lookups by teacher
- Material visibility queries
- Enrollment queries

## Important Notes

1. **Data Types:**
   - Timestamps are stored as BIGINT (JavaScript Date.now() format)
   - Prices use DECIMAL(10,2) for accuracy
   - ENUMs for restricted values (role, payment_status, etc.)
   - JSON for flexible data (tags)

2. **Cascading Deletes:**
   - Deleting a teacher deletes all their courses, students, and materials
   - Deleting a course deletes all enrollments and materials
   - Library file deletion sets course_materials.library_file_id to NULL

3. **Unique Constraints:**
   - Email addresses must be unique
   - Teacher codes must be unique
   - Course codes must be unique
   - One enrollment per student per course

## Next Steps

After setting up the database, you'll need to:

1. Create a backend API server (see `/database/backend-setup-guide.md`)
2. Update the React Native app to use API calls instead of local storage
3. Implement authentication and security
4. Test all CRUD operations

## Testing the Database

Run these queries to verify setup:

```sql
-- Check all tables
SHOW TABLES;

-- Check sample data
SELECT * FROM users;
SELECT * FROM courses;
SELECT * FROM enrollments;

-- Test relationship
SELECT
    u.name as student_name,
    c.title as course_title,
    e.payment_status
FROM enrollments e
JOIN users u ON e.student_id = u.id
JOIN courses c ON e.course_id = c.id;
```

## Backup and Restore

### Create Backup:
```bash
mysqldump -u root -p educonnect_db > backup.sql
```

### Restore from Backup:
```bash
mysql -u root -p educonnect_db < backup.sql
```
