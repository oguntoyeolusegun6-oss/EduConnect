# Troubleshooting Guide - EduConnect

## Common Issues and Solutions

### 🔴 Network Error: Cannot Connect to Backend Server

**Error Message:**
```
Backend Server Not Connected
Cannot connect to your backend server at 192.168.1.205:3000
```

**Symptoms:**
- Admin dashboard shows connection error
- Red error screen with alert icon
- "Try Again" button appears

**Solution Checklist:**

#### 1. Verify Backend Server is Running
```powershell
# In PowerShell, navigate to backend folder
cd C:\path\to\your\project\workspace\backend

# Start the backend server
node server.js
```

**Expected Output:**
```
Server running on port 3000
Database connected successfully
```

If you see this output, the backend is running correctly.

#### 2. Check Your Network Connection
- Ensure your phone and Windows laptop are on the **same WiFi network**
- Do NOT use cellular data on your phone
- Check WiFi network name on both devices

#### 3. Verify IP Address
```powershell
# In PowerShell, check your IP address
ipconfig
```

Look for "IPv4 Address" under your WiFi adapter (usually starts with 192.168.x.x)

**If your IP address changed:**
1. Update `/src/config/api.ts` with new IP:
```typescript
export const API_BASE_URL = __DEV__
  ? 'http://YOUR_NEW_IP:3000/api'  // Replace with new IP
  : 'https://your-production-api.com/api';
```

#### 4. Windows Firewall Settings
Windows Firewall might be blocking port 3000.

**Create Firewall Rule:**
1. Open Windows Defender Firewall with Advanced Security
2. Click "Inbound Rules" → "New Rule"
3. Select "Port" → Click Next
4. Select "TCP" and enter "3000" → Click Next
5. Select "Allow the connection" → Click Next
6. Check all profiles (Domain, Private, Public) → Click Next
7. Name it "Node.js Backend Port 3000" → Click Finish

#### 5. Test Backend Connection
**In a web browser on your phone:**
Visit: `http://192.168.1.205:3000/api/health`

**Expected Response:**
```json
{
  "status": "OK",
  "message": "EduConnect API server is running",
  "timestamp": "2025-11-17T05:31:48.586Z"
}
```

If you see this, your backend is accessible!

#### 6. Verify MySQL is Running
```powershell
# Check MySQL service status in PowerShell
Get-Service -Name MySQL*
```

**Expected Output:**
Status should be "Running"

If not running:
```powershell
# Start MySQL service
Start-Service -Name MySQL80
```

#### 7. Test Database Connection
Open MySQL Workbench and run:
```sql
USE educonnect_db;
SHOW TABLES;
```

You should see:
- courses
- enrollments
- library_files
- materials
- meetings
- users

---

### 🔴 Admin Login Not Working

**Issue:** Cannot login with admin credentials

**Solution:**

1. Verify credentials are exactly:
   - Email: `admin@educonnect.com` (lowercase)
   - Password: `Liberty2025!` (capital L, exclamation at end)

2. Check for typos (common mistakes):
   - Extra spaces before/after email or password
   - Wrong capitalization in password
   - Missing exclamation mark

3. If still not working, try alternative method:
   - On onboarding screen, select "Teacher" role
   - Enter any name
   - Enter email: `admin@educonnect.com`
   - App will auto-detect admin email and grant admin access

---

### 🔴 No Data Showing in Admin Dashboard

**Issue:** Dashboard loads but shows 0 users, 0 courses

**Possible Causes:**

#### A. Database is Empty
Check in MySQL Workbench:
```sql
SELECT COUNT(*) FROM users;
SELECT COUNT(*) FROM courses;
```

If counts are 0, your database is empty. You need to:
1. Create teacher accounts in the app
2. Create student accounts
3. Create courses as a teacher

#### B. Backend Not Returning Data
Check backend terminal for errors. Should see:
```
GET /api/users 200
GET /api/courses 200
```

If you see errors, restart the backend server.

#### C. Data Format Issues
Pull down to refresh the dashboard. The app will re-fetch all data.

---

### 🟡 App Crashes or Freezes

**Solution:**
1. Close and reopen the Vibecode app
2. Restart the dev server (Vibecode system handles this automatically)
3. Check `expo.log` file for error details

---

### 🟡 TypeScript Errors

**Issue:** Red squiggly lines in code editor

**Solution:**
These are often just type checking warnings. The app should still run. If it prevents compilation:

```bash
# In project root
bun run typecheck
```

Fix any reported errors.

---

### 🟡 Styles Not Appearing

**Issue:** UI elements look unstyled or wrong

**Possible Causes:**

1. **NativeWind not initialized**: Restart dev server
2. **Using className on unsupported component**: Use `style` prop instead for:
   - `<CameraView>`
   - `<LinearGradient>`
   - Animated components

3. **Tailwind classes not recognized**: Check `tailwind.config.js`

---

### 🟡 Port 3000 Already in Use

**Error:** `Error: listen EADDRINUSE: address already in use :::3000`

**Solution:**

```powershell
# Find process using port 3000
netstat -ano | findstr :3000

# Note the PID (last column)
# Kill the process (replace 1234 with actual PID)
taskkill /PID 1234 /F

# Restart backend server
node server.js
```

---

## Backend Server Won't Start

### Error: "Cannot find module 'express'"

**Solution:**
```powershell
cd backend
npm install
node server.js
```

### Error: "Access denied for user 'root'@'localhost'"

**Solution:**
Wrong MySQL password in `/backend/.env`

Update to correct password:
```env
DB_PASSWORD=Liberty2025!
```

### Error: "Unknown database 'educonnect_db'"

**Solution:**
Database not created. In MySQL Workbench:
```sql
CREATE DATABASE educonnect_db;
```

Then run the table creation scripts from `QUICKSTART.md`

---

## Quick Diagnostic Commands

### Check Everything at Once

**PowerShell Script:**
```powershell
# 1. Check Node.js installed
node --version

# 2. Check MySQL service
Get-Service -Name MySQL*

# 3. Check port 3000
netstat -ano | findstr :3000

# 4. Check your IP address
ipconfig | findstr IPv4

# 5. Test backend health (in browser)
# Visit: http://192.168.1.205:3000/api/health
```

### Expected Good State:
- ✅ Node.js version appears (v18 or higher)
- ✅ MySQL service status: Running
- ✅ Port 3000 shows node.exe process
- ✅ IP address starts with 192.168.x.x
- ✅ Health endpoint returns JSON with "OK" status

---

## Still Having Issues?

### Contact Information
If issues persist after trying all solutions:

1. **Check Backend Terminal Output** - Look for error messages
2. **Check MySQL Workbench** - Verify database and tables exist
3. **Check Windows Firewall** - Make sure port 3000 is allowed
4. **Check Network** - Both devices on same WiFi

### Common Error Patterns

**"Network Error" → Backend server not running or IP wrong**
**"Database error" → MySQL not running or wrong credentials**
**"Cannot connect" → Firewall blocking or different networks**
**"No data" → Database empty or backend not returning data**

---

## Prevention Tips

### Always Before Opening App:
1. ✅ Start MySQL service (if not auto-start)
2. ✅ Start backend server (`node server.js`)
3. ✅ Verify both phone and laptop on same WiFi
4. ✅ Check backend terminal shows "Server running on port 3000"

### Keep These Files Updated:
- `/src/config/api.ts` - If your IP address changes
- `/backend/.env` - If MySQL password changes
- `README.md` - Document any custom changes

---

## Error Log Reference

When errors occur, the app now shows user-friendly error screens instead of console logs. This makes debugging easier for non-technical users.

### Where to Find Logs:
- **Backend logs**: PowerShell terminal running `node server.js`
- **App logs**: `expo.log` file in project root (read-only via Vibecode app)
- **Database logs**: MySQL Workbench logs

---

Built with ❤️ for EduConnect | Last Updated: 2025-11-17
