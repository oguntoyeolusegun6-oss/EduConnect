# 🔐 Admin Access Guide - Application Owner

## Your Admin Login Credentials

**Email:** `admin@educonnect.com`
**Password:** `Liberty2025!`

---

## How to Access Your Admin Dashboard

### Step 1: Open the App
Open the EduConnect app on your phone connected to the Vibecode system.

### Step 2: Find the Admin Access Button
On the main onboarding screen (the purple gradient screen), you'll see:
- **EduConnect** logo at the top
- **"Admin Access"** button with a shield icon right below the subtitle

### Step 3: Tap "Admin Access"
This will open a dedicated admin login screen.

### Step 4: Enter Your Credentials
- **Email:** `admin@educonnect.com`
- **Password:** `Liberty2025!`

### Step 5: Tap "Login as Admin"
You'll be taken to your admin dashboard.

---

## What You Can See in Your Admin Dashboard

### 📊 Overview Statistics (Top Cards)
- **Total Users** - All registered users (teachers + students + admins)
- **Teachers** - Number of teacher accounts
- **Students** - Number of student accounts
- **Courses** - Total courses created by all teachers

### 👥 Recent Users Section
For each user, you can see:
- Full name
- Email address
- Role badge (Teacher or Student)
- Teacher code (for teachers)
- Registration date

### 📚 Recent Courses Section
For each course, you can see:
- Course title
- Description
- Teacher name
- Price
- Duration
- Course registration code

### 🔄 Additional Features
- **Pull to Refresh** - Swipe down to reload all data from database
- **Logout Button** - Top right corner, returns you to onboarding

---

## Admin Access Methods

### Method 1: Admin Login Screen (Recommended)
1. Tap "Admin Access" button on onboarding screen
2. Enter email: `admin@educonnect.com`
3. Enter password: `Liberty2025!`
4. Tap "Login as Admin"

### Method 2: Quick Registration (Alternative)
1. On onboarding screen, select "Teacher" role
2. Enter your name
3. Enter email: `admin@educonnect.com`
4. Tap "Get Started"
5. App will automatically detect admin email and grant admin access

---

## Testing Your Admin Dashboard

### Quick Test Checklist:
- [ ] Open app and see "Admin Access" button
- [ ] Tap button and see admin login screen
- [ ] Enter credentials and login successfully
- [ ] See overview statistics cards
- [ ] See list of recent users
- [ ] See list of recent courses
- [ ] Pull down to refresh data
- [ ] Verify counts match your MySQL database
- [ ] Logout and return to onboarding

### Expected Initial Data:
Based on your MySQL database, you should see:
- **Teacher:** Dr. Sarah Johnson (code: ABC123)
- **Student:** John Doe (assigned to Dr. Sarah Johnson)

---

## Verifying Data in MySQL Workbench

You can cross-check the data shown in your admin dashboard with MySQL Workbench.

### Check All Users:
```sql
SELECT id, name, email, role, teacher_code, assigned_teacher_id
FROM users
ORDER BY created_at DESC;
```

### Check All Courses:
```sql
SELECT id, title, teacher_name, price, duration, course_code
FROM courses
ORDER BY created_at DESC;
```

### Check Teachers and Their Students:
```sql
SELECT
    t.name as teacher_name,
    t.teacher_code,
    COUNT(s.id) as student_count
FROM users t
LEFT JOIN users s ON s.assigned_teacher_id = t.id AND s.role = 'student'
WHERE t.role = 'teacher'
GROUP BY t.id;
```

---

## Backend Connection Info

Your app is connected to:
- **Backend API:** `http://192.168.1.205:3000/api`
- **Database:** MySQL on localhost (Windows laptop)
- **Database Name:** `educonnect_db`
- **Database Password:** `Liberty2025!`

Make sure your backend server is running:
```powershell
# In PowerShell, navigate to backend folder
cd C:\path\to\your\project\workspace\backend

# Start the server
node server.js
```

You should see: `Server running on port 3000`

---

## Security Notes

⚠️ **Important for Production:**

The current admin access is configured for **development and testing purposes**. For production use, you should:

1. **Change the password** to something more secure
2. **Add password hashing** (bcrypt) in the database
3. **Implement JWT tokens** for session management
4. **Add multi-factor authentication** for admin accounts
5. **Set up proper role-based access control**
6. **Log all admin actions** for audit trail

**Current Security:**
- Password is hardcoded in AdminLoginScreen.tsx
- No password hashing
- Anyone with access to the code can see credentials
- Perfect for testing, not for production

---

## Troubleshooting

### Can't See "Admin Access" Button
- Make sure you're on the main onboarding screen (purple gradient with EduConnect logo)
- The button is below "Learn, Teach, Connect" subtitle
- Has a shield icon and says "Admin Access"

### Login Not Working
- Verify email is exactly: `admin@educonnect.com` (lowercase)
- Verify password is exactly: `Liberty2025!` (capital L, ends with !)
- Check backend server is running on your Windows laptop

### No Data Showing
- Pull down to refresh
- Check backend server is running: `http://192.168.1.205:3000/api/health`
- Verify MySQL database has data
- Check phone and laptop are on same network

### Backend Not Connecting
- Verify IP address: `192.168.1.205`
- Check Windows Firewall allows port 3000
- Restart backend server
- Check MySQL service is running

---

## Next Steps

Now that you have admin access, you can:

1. **Monitor all platform activity** from your phone
2. **See all teachers and their codes**
3. **Track all courses and enrollments**
4. **Verify new user registrations**
5. **Monitor course creation**

---

## Quick Reference Card

📱 **Admin Access**
- Button: "Admin Access" with shield icon (onboarding screen)
- Email: `admin@educonnect.com`
- Password: `Liberty2025!`

🖥️ **Backend**
- URL: `http://192.168.1.205:3000`
- Start: `node server.js` in backend folder
- Health: `http://192.168.1.205:3000/api/health`

💾 **Database**
- Name: `educonnect_db`
- User: `root`
- Password: `Liberty2025!`
- Tool: MySQL Workbench

---

## You're All Set! 🎉

Your admin dashboard is ready to use. Open the app, tap "Admin Access", and login to see all your users, teachers, students, and courses!

**Need Help?**
- Check backend is running
- Verify database connection
- Pull to refresh for latest data
- Review logs in MySQL Workbench
