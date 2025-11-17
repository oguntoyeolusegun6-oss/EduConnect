# 🚀 Quick Start Instructions for Your Windows Laptop

## Your Configuration is Ready!

✅ MySQL Password: Set to `Liberty2025!`
✅ Your IP Address: `192.168.1.205`
✅ React Native app configured to connect

---

## Option 1: Easy Start (Recommended)

### Just Double-Click This File:
```
backend/START-BACKEND.bat
```

It will:
- Check if Node.js is installed
- Install dependencies automatically
- Start the backend server
- Show you the server URLs

---

## Option 2: Manual Start

### Step 1: Open Command Prompt
Press `Windows Key + R`, type `cmd`, press Enter

### Step 2: Navigate to Backend Folder
```cmd
cd C:\Users\YourName\path\to\workspace\backend
```

### Step 3: Install Dependencies (First Time Only)
```cmd
npm install
```

### Step 4: Start Server
```cmd
npm run dev
```

---

## ✅ What You Should See

```
✅ Database connected successfully
🚀 EduConnect API Server
📡 Server running on http://localhost:3000
🔗 Health check: http://localhost:3000/api/health
```

---

## 🧪 Test the Connection

### Test 1: From Windows Browser
Open: http://localhost:3000/api/health

Should see:
```json
{"status": "OK", "message": "EduConnect API server is running"}
```

### Test 2: From Your Phone Browser
Open: http://192.168.1.205:3000/api/health

Should see the same JSON response.

✅ If Test 2 works, your app can connect!

---

## 🔥 Windows Firewall

When you first start the server, Windows will show a security alert:
- ✅ Check BOTH boxes (Private and Public networks)
- ✅ Click "Allow access"

---

## 🎯 Test with Your App

1. **Backend Server Running** ✓ (Keep Command Prompt open)
2. **Open your EduConnect app** on your phone
3. **Create a Teacher Account:**
   - Select "Teacher" role
   - Enter: Name: "Test Teacher", Email: "test@teacher.com"
   - Click "Get Started"
4. **Check MySQL Workbench:**
   ```sql
   SELECT * FROM users WHERE email = 'test@teacher.com';
   ```
   You should see your new teacher!

---

## 🐛 Common Issues

### ❌ "Database connection failed"
→ Check MySQL Workbench is open and connected
→ Verify database `educonnect_db` exists
→ Password in `.env` file is correct (Liberty2025!)

### ❌ "Port 3000 already in use"
→ Close other programs using port 3000
→ Or change PORT=3001 in `.env` file

### ❌ Phone can't connect (Test 2 fails)
→ Ensure phone and laptop on SAME Wi-Fi network
→ Allow port 3000 through Windows Firewall
→ Restart backend server

### ❌ "Cannot find module"
→ Run `npm install` in backend folder
→ Delete `node_modules` folder and run `npm install` again

---

## 📂 Your Backend Files Location

All backend files are in:
```
workspace/backend/
├── .env                     ← Your database credentials
├── START-BACKEND.bat        ← Double-click to start!
├── server.js                ← Main server file
├── config/database.js       ← MySQL connection
├── controllers/             ← API logic
├── routes/                  ← API endpoints
└── package.json             ← Dependencies
```

---

## 💡 Important Notes

1. **Keep Backend Running:** Don't close the Command Prompt window while testing the app

2. **Same Wi-Fi Network:** Your phone and laptop MUST be on the same Wi-Fi

3. **IP Address Changed?** If your laptop gets a new IP address:
   - Run `ipconfig` to find new IP
   - Update `/src/config/api.ts` in your project

4. **MySQL Must Be Running:** Start MySQL Workbench and ensure connection works

---

## 🎉 You're Ready!

Start the backend server and test your app. All data will now be saved to your MySQL database!

Need help? Check the error messages in the Command Prompt window.
