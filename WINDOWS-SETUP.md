# 🖥️ Windows Setup Guide for EduConnect Database Connection

## Complete Step-by-Step Guide for Windows

### Prerequisites Check
- ✅ Windows 10 or 11
- ✅ MySQL Workbench installed and database created
- ✅ Node.js installed (check: `node --version` in Command Prompt)
- ✅ This project folder on your Windows laptop

---

## Part 1: Setup Backend Server (10 minutes)

### Step 1: Open Command Prompt or PowerShell
- Press `Windows Key + R`
- Type `cmd` and press Enter
- Or search for "Command Prompt" in Start Menu

### Step 2: Navigate to Backend Folder
```cmd
cd C:\path\to\your\project\workspace\backend
```

Example:
```cmd
cd C:\Users\YourName\Desktop\educonnect\workspace\backend
```

### Step 3: Install Backend Dependencies
```cmd
npm install
```

Wait for installation to complete (1-2 minutes)

### Step 4: Create .env File

**Option A: Using Notepad**
1. Open Notepad
2. Copy and paste this:
```
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_NAME=educonnect_db
DB_USER=root
DB_PASSWORD=your_actual_mysql_password
DB_CONNECTION_LIMIT=10
```
3. Save as: `backend\.env` (make sure to select "All Files" as file type, not .txt)

**Option B: Using Command Line**
```cmd
copy .env.example .env
notepad .env
```
Then edit the MySQL password and save.

### Step 5: Verify MySQL is Running
1. Open MySQL Workbench
2. Connect to your local MySQL server
3. Verify `educonnect_db` database exists
4. Run: `SHOW TABLES;` - should show all 7 tables

### Step 6: Start Backend Server
```cmd
npm run dev
```

**You should see:**
```
✅ Database connected successfully
🚀 EduConnect API Server
📡 Server running on http://localhost:3000
🔗 Health check: http://localhost:3000/api/health
```

**If you see errors:**
- ❌ Database connection failed → Check MySQL password in `.env`
- ❌ Port 3000 in use → Change PORT in `.env` to 3001
- ❌ npm not found → Install Node.js from nodejs.org

---

## Part 2: Find Your Windows IP Address

### Method 1: Using Command Prompt (Recommended)
```cmd
ipconfig
```

Look for:
```
Wireless LAN adapter Wi-Fi:
   IPv4 Address. . . . . . . . . . . : 192.168.1.100
```

**Copy this IP address!** (It will be something like `192.168.1.xxx`)

### Method 2: Using Windows Settings
1. Open Settings
2. Go to Network & Internet
3. Click Wi-Fi → Properties
4. Scroll down to find IPv4 address

### Method 3: Using PowerShell
```powershell
Get-NetIPAddress -AddressFamily IPv4 | Where-Object {$_.InterfaceAlias -like "*Wi-Fi*"} | Select-Object IPAddress
```

---

## Part 3: Configure React Native App

### Step 1: Open Project in Code Editor
Open the file: `workspace\src\config\api.ts`

### Step 2: Update IP Address
Find this line:
```typescript
? 'http://192.168.1.100:3000/api'
```

Replace `192.168.1.100` with **YOUR IP address from Part 2**

Example:
```typescript
export const API_BASE_URL = __DEV__
  ? 'http://192.168.1.105:3000/api' // <-- Your actual IP
  : 'https://your-production-api.com/api';
```

### Step 3: Save the File

---

## Part 4: Configure Windows Firewall (IMPORTANT!)

Your React Native app needs to access the backend server through Windows Firewall.

### Option A: Quick Method (Recommended for Testing)

1. Open Windows Defender Firewall
   - Search "Firewall" in Start Menu
   - Click "Windows Defender Firewall with Advanced Security"

2. Click "Inbound Rules" on the left

3. Click "New Rule..." on the right

4. Select "Port" → Click Next

5. Select "TCP" and enter port: `3000` → Click Next

6. Select "Allow the connection" → Click Next

7. Check all boxes (Domain, Private, Public) → Click Next

8. Name it: "EduConnect Backend" → Click Finish

### Option B: Allow Node.js Through Firewall

When you first start the backend (`npm run dev`), Windows might show a security alert:
- ✅ **Check both boxes** (Private and Public networks)
- ✅ Click "Allow access"

---

## Part 5: Test the Connection

### Test 1: Backend Health Check

Open your web browser and go to:
```
http://localhost:3000/api/health
```

**Should see:**
```json
{
  "status": "OK",
  "message": "EduConnect API server is running",
  "timestamp": "2025-..."
}
```

### Test 2: Test from Mobile/Emulator

In your browser, replace `localhost` with your IP:
```
http://192.168.1.105:3000/api/health
```
(Use YOUR IP address)

**If this works, your phone/emulator can connect!**

### Test 3: Test User Creation

Open a new Command Prompt and run:
```cmd
curl -X POST http://localhost:3000/api/users -H "Content-Type: application/json" -d "{\"id\":\"test_001\",\"name\":\"Test User\",\"email\":\"test@test.com\",\"role\":\"teacher\",\"teacherCode\":\"TEST01\"}"
```

Then check MySQL:
```sql
SELECT * FROM users WHERE email = 'test@test.com';
```

---

## Part 6: Run React Native App

### Step 1: Open New Command Prompt
Keep the backend server running in the first terminal!

### Step 2: Navigate to Project Root
```cmd
cd C:\path\to\your\project\workspace
```

### Step 3: Start Expo
```cmd
bun start --reset-cache
```

Or if using npm:
```cmd
npm start -- --reset-cache
```

### Step 4: Test on Device

**If using Expo Go on your phone:**
1. Make sure phone is on same Wi-Fi network as laptop
2. Scan QR code with Expo Go app
3. Create a teacher account
4. Check MySQL: `SELECT * FROM users;`

**If using Android Emulator:**
- Use the IP address you found in Part 2
- Emulator should be able to connect

---

## Part 7: Troubleshooting Common Windows Issues

### ❌ "Cannot connect to backend" from app

**Solution 1: Check if backend is running**
```cmd
curl http://localhost:3000/api/health
```

**Solution 2: Verify firewall**
- Temporarily disable Windows Firewall
- Try again
- If it works, add firewall rule (see Part 4)

**Solution 3: Check anti-virus**
- Some anti-virus software blocks port 3000
- Add exception for Node.js

### ❌ "npm: command not found"

**Solution:**
1. Download Node.js from https://nodejs.org
2. Install with default settings
3. Restart Command Prompt
4. Try again

### ❌ "Port 3000 is already in use"

**Solution:**
Find what's using port 3000:
```cmd
netstat -ano | findstr :3000
```

Kill the process:
```cmd
taskkill /PID <process_id> /F
```

Or change port in backend `.env`:
```
PORT=3001
```
Then update React Native `api.ts` accordingly.

### ❌ Database connection errors

**Solution:**
1. Open MySQL Workbench
2. Try to connect manually
3. If it works, check `.env` file has correct password
4. Make sure MySQL service is running:
   - Open Services (search in Start Menu)
   - Find "MySQL80" or similar
   - Make sure it's "Running"

### ❌ Phone/emulator can't connect

**Check 1: Same Wi-Fi Network**
```cmd
ipconfig
```
Note your Wi-Fi adapter's IP

On your phone: Settings → Wi-Fi → Check you're on same network

**Check 2: Windows Firewall**
- Complete Part 4 steps
- Or temporarily disable firewall for testing

**Check 3: Correct IP Address**
- Double-check IP in `src/config/api.ts`
- Make sure it matches `ipconfig` output

---

## Part 8: Keep Backend Running While Testing

### Method 1: Keep Command Prompt Open
- Don't close the Command Prompt window running `npm run dev`
- Minimize it while testing

### Method 2: Run as Background Service (Advanced)

Install PM2:
```cmd
npm install -g pm2
```

Start backend:
```cmd
cd backend
pm2 start server.js --name educonnect-backend
```

Commands:
```cmd
pm2 status          # Check status
pm2 logs            # View logs
pm2 stop educonnect-backend   # Stop
pm2 restart educonnect-backend # Restart
```

---

## Quick Reference Card

### Backend Commands
```cmd
cd backend
npm run dev          # Start backend
npm start            # Production mode
```

### Find IP Address
```cmd
ipconfig             # Look for IPv4 Address under Wi-Fi adapter
```

### Test Backend
```
Browser: http://localhost:3000/api/health
Browser: http://YOUR_IP:3000/api/health
```

### MySQL Check
```sql
SHOW TABLES;
SELECT * FROM users;
SELECT * FROM courses;
```

### Files to Edit
1. `backend\.env` - MySQL password
2. `src\config\api.ts` - Your IP address

### Ports to Remember
- Backend API: `3000`
- MySQL: `3306`
- Expo Metro: `8081`

---

## Complete Workflow

1. ✅ Open MySQL Workbench → Verify database running
2. ✅ Open Command Prompt #1 → `cd backend` → `npm run dev`
3. ✅ Test in browser → `http://localhost:3000/api/health`
4. ✅ Open Command Prompt #2 → `cd workspace` → `bun start`
5. ✅ Open Expo Go on phone → Scan QR code
6. ✅ Test creating teacher → Check MySQL for new user

---

## Video Tutorial Script (If Needed)

### 1. Start Backend (30 seconds)
- Open Command Prompt
- cd to backend folder
- npm run dev
- Show successful connection message

### 2. Find IP (15 seconds)
- Run ipconfig
- Highlight IPv4 address
- Copy it

### 3. Update Config (30 seconds)
- Open api.ts in editor
- Show line to change
- Paste IP address
- Save file

### 4. Configure Firewall (60 seconds)
- Open Windows Firewall
- Create new inbound rule
- Select port 3000
- Allow connection
- Finish

### 5. Test Connection (45 seconds)
- Open browser
- Go to localhost:3000/api/health
- Show success response
- Go to IP:3000/api/health
- Show success response

### 6. Run App (30 seconds)
- Open new Command Prompt
- bun start
- Scan QR code on phone
- App loads successfully

Total: ~3.5 minutes

---

## Need Help?

If you get stuck:
1. Check the error message in Command Prompt
2. Verify MySQL password in `.env`
3. Make sure port 3000 is open in firewall
4. Ensure phone and laptop are on same Wi-Fi
5. Try accessing `http://YOUR_IP:3000/api/health` in phone's browser

Your Windows laptop is now configured as a backend server for your EduConnect app! 🎉
