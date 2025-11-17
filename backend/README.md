# EduConnect Backend Server

This is the backend API server for the EduConnect mobile application.

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in this directory:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_NAME=educonnect_db
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_CONNECTION_LIMIT=10
```

### 3. Ensure MySQL Database is Running

- Open MySQL Workbench
- Make sure the `educonnect_db` database is created with all tables
- Verify connection settings match your `.env` file

### 4. Start the Server

Development mode (with auto-reload):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

### 5. Test the API

The server will run on `http://localhost:3000`

Test health check:
```bash
curl http://localhost:3000/api/health
```

### 6. Connect React Native App

Update `/src/config/api.ts` in your React Native app:
- Find your computer's local IP address
  - Windows: `ipconfig` (look for IPv4 Address)
  - Mac/Linux: `ifconfig` or `ip addr` (look for inet)
- Update `API_BASE_URL` to use your IP (e.g., `http://192.168.1.100:3000/api`)

## API Endpoints

### Users
- `POST /api/users` - Create user
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `GET /api/users/teacher-code/:code` - Get teacher by code
- `GET /api/users/teacher/:teacherId/students` - Get students by teacher
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Courses
- `POST /api/courses` - Create course
- `GET /api/courses` - Get all courses
- `GET /api/courses/:id` - Get course by ID
- `GET /api/courses/teacher/:teacherId` - Get courses by teacher
- `GET /api/courses/course-code/:code` - Get course by code
- `GET /api/courses/:id/students` - Get enrolled students
- `PUT /api/courses/:id` - Update course
- `DELETE /api/courses/:id` - Delete course

### Enrollments
- `POST /api/enrollments` - Create enrollment
- `GET /api/enrollments/student/:studentId` - Get by student
- `GET /api/enrollments/course/:courseId` - Get by course
- `PUT /api/enrollments/:id/payment` - Update payment status
- `DELETE /api/enrollments/:id` - Delete enrollment

### Materials
- `POST /api/materials` - Create material
- `GET /api/materials/course/:courseId` - Get all materials for course
- `GET /api/materials/course/:courseId/visible` - Get visible materials
- `PUT /api/materials/:id` - Update material
- `PATCH /api/materials/:id/toggle-visibility` - Toggle visibility
- `DELETE /api/materials/:id` - Delete material

### Meetings
- `POST /api/meetings` - Create meeting
- `GET /api/meetings/course/:courseId` - Get meetings for course
- `PUT /api/meetings/:id` - Update meeting
- `DELETE /api/meetings/:id` - Delete meeting

### Library Files
- `POST /api/library-files` - Create library file
- `GET /api/library-files/teacher/:teacherId` - Get library files by teacher
- `POST /api/library-files/:id/add-to-course` - Add file to course
- `PUT /api/library-files/:id` - Update library file
- `DELETE /api/library-files/:id` - Delete library file

## Troubleshooting

### Cannot connect from React Native app
- Check firewall settings
- Ensure backend server is running
- Verify IP address in React Native `api.ts` config
- Make sure you're on the same WiFi network

### Database connection errors
- Verify MySQL is running
- Check `.env` credentials
- Ensure `educonnect_db` database exists

### Port already in use
- Change PORT in `.env` file
- Update React Native app's API_BASE_URL accordingly
