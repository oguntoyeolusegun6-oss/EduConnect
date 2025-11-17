# 🔐 Admin Dashboard Setup Guide

## How to Access Admin Dashboard

The Admin Dashboard is a special view for the application owner to see all users, teachers, students, courses, and enrollments.

### Method 1: Use Admin Email (Easiest)

When registering on the onboarding screen:

1. **Select "Teacher" role**
2. **Enter email:** `admin@educonnect.com`
3. **Enter your name**
4. **Click "Get Started"**

✅ You'll be automatically logged in as **Admin** with full access!

### Method 2: Use Secret Admin Code

When registering as a student:

1. **Select "Student" role**
2. **Choose "Teacher Code"** registration mode
3. **Enter code:** `ADMIN`
4. **Fill in name and email**
5. **Click "Get Started"**

✅ You'll be logged in as **Admin**!

---

## 📊 What You Can See in Admin Dashboard

### Overview Statistics:
- **Total Users** - All registered users (teachers + students)
- **Total Teachers** - Number of teachers
- **Total Students** - Number of students
- **Total Courses** - All courses created
- **Total Enrollments** - Active enrollments

### Recent Activity:
- **Recent Users** - Last 5 users who registered
  - Name, email, role (Teacher/Student)
  - Teacher codes
  - Registration date

- **Recent Courses** - Last 5 courses created
  - Course title and description
  - Teacher name
  - Price and duration
  - Course codes

### Features:
- **Pull to Refresh** - Swipe down to reload data
- **Live Data** - Connected to MySQL database
- **Logout Button** - Return to onboarding screen

---

## 🧪 Test Admin Dashboard

### Step 1: Access Admin Dashboard

**On your phone:**
1. Open EduConnect app
2. Select "Teacher" role
3. Email: `admin@educonnect.com`
4. Name: `Your Name`
5. Click "Get Started"

### Step 2: View Dashboard

You should see:
- Purple gradient header with stats cards
- 4 stat cards showing counts
- List of recent users
- List of recent courses
- Pull to refresh works

### Step 3: Verify in MySQL

Check the admin user was created:
```sql
SELECT * FROM users WHERE role = 'admin';
```

---

## 🔍 Database Queries for Admins

As an admin, you can run these queries in MySQL Workbench to get deeper insights:

### All Users by Role:
```sql
SELECT role, COUNT(*) as count
FROM users
GROUP BY role;
```

### Teachers with Most Students:
```sql
SELECT
    u.name as teacher_name,
    u.teacher_code,
    COUNT(s.id) as student_count
FROM users u
LEFT JOIN users s ON s.assigned_teacher_id = u.id AND s.role = 'student'
WHERE u.role = 'teacher'
GROUP BY u.id
ORDER BY student_count DESC;
```

### Most Popular Courses:
```sql
SELECT
    c.title,
    c.teacher_name,
    COUNT(e.id) as enrollment_count,
    c.price
FROM courses c
LEFT JOIN enrollments e ON e.course_id = c.id
GROUP BY c.id
ORDER BY enrollment_count DESC
LIMIT 10;
```

### Revenue by Course:
```sql
SELECT
    c.title,
    c.teacher_name,
    c.price,
    COUNT(e.id) as enrollments,
    (c.price * COUNT(e.id)) as total_revenue
FROM courses c
LEFT JOIN enrollments e ON e.course_id = c.id AND e.payment_status = 'paid'
GROUP BY c.id
ORDER BY total_revenue DESC;
```

### Recent Activity (Last 7 Days):
```sql
SELECT
    'User' as type,
    name as title,
    email as details,
    FROM_UNIXTIME(created_at/1000) as created_date
FROM users
WHERE created_at > (UNIX_TIMESTAMP() - 604800) * 1000
UNION ALL
SELECT
    'Course' as type,
    title,
    teacher_name as details,
    FROM_UNIXTIME(created_at/1000) as created_date
FROM courses
WHERE created_at > (UNIX_TIMESTAMP() - 604800) * 1000
ORDER BY created_date DESC;
```

---

## 🎯 Admin Dashboard Features

### Current Features ✅:
- View total statistics
- See recent users
- See recent courses
- Pull to refresh
- Logout option

### Future Enhancements (Not Yet Implemented):
- Delete users/courses
- Ban users
- Edit course details
- View all enrollments
- Revenue analytics
- User search
- Export data to CSV

---

## 🔐 Security Notes

**Important:**
- The admin email `admin@educonnect.com` is hardcoded
- Anyone who knows this email can become admin
- For production, you should:
  1. Add proper authentication
  2. Use secure admin credentials
  3. Implement role-based permissions
  4. Add password protection

**Current Implementation:**
- This is a **development/testing** admin access
- Perfect for monitoring your app
- Not secure for production use

---

## 📱 How to Switch Between Roles

To test different roles:

1. **Logout** from current account (tap logout icon)
2. Register with different credentials:
   - Admin: `admin@educonnect.com`
   - Teacher: Any other email
   - Student: Use teacher code or course code

---

## ✅ Quick Test Checklist

- [ ] Can access admin dashboard with `admin@educonnect.com`
- [ ] See correct user count
- [ ] See correct teacher/student counts
- [ ] See correct course count
- [ ] Recent users list shows properly
- [ ] Recent courses list shows properly
- [ ] Pull to refresh works
- [ ] Data matches MySQL database
- [ ] Logout returns to onboarding

---

## 🎉 You're Now the Admin!

You have full visibility into your EduConnect application. Monitor users, track courses, and oversee all activity from the admin dashboard!

**Admin Email:** `admin@educonnect.com`
**Admin Code:** `ADMIN` (when registering as student)

Enjoy your admin powers! 👑
