# EduConnect - Educational Platform App

A complete learning management system (LMS) built with React Native and Expo that connects teachers with students for online learning. Each teacher gets their own unique invite code, and students can only access courses from their assigned teacher.

**✨ Now with Web Support!** Access EduConnect from any laptop or desktop browser with a fully responsive web interface.

**📱 Ready for App Store!** Configured for iOS App Store submission. See APP_STORE_PUBLISHING_GUIDE.md for detailed instructions.

## Platform Support

- 📱 **iOS**: Native mobile experience (App Store ready)
- 🤖 **Android**: Native mobile experience
- 💻 **Web**: Responsive web interface for laptops and desktops

## Key Features

### 🎓 Unique Teacher Invite System
- Each teacher receives a unique 6-character invite code
- **Shareable Registration Links**: Generate direct links that auto-fill the teacher code
- **Per-Course Registration Links**: Each course has its own shareable link with course details
- Students can join via deep link or manual code entry
- Students only see courses from their assigned teacher
- Teachers can share via copy, native share, or link
- Complete isolation between different teacher classes

### 🎥 Embedded Video Meetings (NEW!)
- **Built-in Video Calling**: WebRTC-powered video meetings directly in the app
- **No External Links**: Teachers don't need Zoom, Google Meet, or other third-party platforms
- **Host Controls**: Teachers can start meetings, toggle audio/video, switch cameras
- **Recording Support**: Add recording URLs after meetings for students to review
- **Real-time Communication**: High-quality video and audio streaming
- **Multi-participant**: Support for teacher-to-student video sessions
- **Meeting Management**: Schedule, start, and manage all meetings from the app

### 👥 Student Management
- **View Enrolled Students**: See complete list of students enrolled in each course
- **Student Information**: Access student names and emails
- **Real-time Enrollment Tracking**: Monitor enrollment numbers across all courses
- **Per-Course Student Lists**: Each course shows its specific enrolled students

### 📁 File Library & Upload System
- **Personal File Library**: Teachers can upload files to a reusable library
- **File Upload**: Support for all file types (PDFs, videos, documents, images, etc.)
- **Reuse Across Courses**: Add library files to multiple courses instantly
- **File Management**: Track which courses use each file
- **Local Storage**: Files stored with metadata (name, size, type, etc.)
- **Organized Storage**: Save files once, reuse everywhere

### For Teachers
- **Unique Teacher Code**: Automatically generated invite code for your students
- **Registration Link Generator**: Create shareable links for easy student registration
- **Per-Course Links**: Generate specific registration links for each course
- **Student List View**: See all enrolled students with their details for each course
- **Easy Sharing**: Copy code, share link, or use native share functionality
- **Course Management**: Create and manage courses with pricing and duration
- **File Upload**: Upload actual files (PDFs, docs, videos) to your personal library
- **File Library**: Reusable file library - upload once, use in multiple courses
- **Materials Management**: Add materials from library or create new links
- **Access Control**: Toggle visibility of materials for students
- **Embedded Video Meetings**: Built-in video calling with WebRTC - no external links needed
- **Recording Storage**: Share session recordings with enrolled students
- **Student Tracking**: View enrollment numbers and manage course access

### For Students
- **Easy Registration**: Join via shareable link or teacher code
- **Teacher-Specific Access**: Join a specific teacher's class using their invite code or link
- **Course Discovery**: Browse available courses from your assigned teacher only
- **Enrollment System**: Enroll in courses with payment processing
- **Access Materials**: View all shared course materials, files, and resources
- **Download Files**: Access uploaded documents, PDFs, videos, and more
- **Join Live Video Sessions**: Embedded video calling to join teacher-hosted meetings
- **Watch Recordings**: Access all past session recordings
- **My Courses**: Track all enrolled courses in one place

### 🔐 Admin Dashboard (Application Owner)
- **Hidden Access**: Secure admin login accessible by tapping the school icon 5 times on the onboarding screen
- **Full System Visibility**: Monitor entire platform activity with enhanced UI
- **User Management**: View all teachers, students, and admin accounts
- **Course Analytics**: Track all courses across all teachers
- **Enrollment Tracking**: Monitor student enrollments platform-wide
- **Payment Management**: Charge and track platform fees from teachers per course
- **Revenue Dashboard**: View total platform revenue and payment status for all courses
- **Payment Settings**: Configure default platform fee amount (USD) for teacher courses
- **Dedicated Login**: Secure admin access with email/password authentication
- **Real-time Statistics**: Large, visible stat cards with gradient header
- **Recent Activity**: View recent user registrations and course creations with improved spacing
- **Copyable Codes**: Tap any teacher code or course code to copy to clipboard
- **Modern UI**: Enhanced visibility with better contrast, larger fonts, and improved button sizes
- **Pull to Refresh**: Live data updates from local storage

## How It Works

### For Teachers:
1. Register as a teacher
2. Receive a unique 6-character teacher code (e.g., "AB12CD")
3. **Generate and share registration link** or copy/share the code
4. Upload files to your personal library for reuse
5. Create courses and add materials from library or new links
6. Only students with your code/link can see and enroll in your courses

### For Students:
1. Click teacher's registration link OR manually register
2. If manual: enter your teacher's invite code
3. Access only courses from your assigned teacher
4. Browse, enroll, and learn from your teacher's content
5. Download and access all course materials

### For Admin:
1. Open app and tap "Admin Access" button on onboarding screen
2. Login with admin credentials: `admin@educonnect.com` / `Liberty2025!`
3. View platform-wide statistics and analytics
4. Monitor all teachers, students, and courses
5. Access Payment Dashboard to track teacher course fees
6. Configure platform fee settings (default fee amount per course)
7. Mark teacher payments as paid once received
8. View total platform revenue from all teacher courses
9. Pull down to refresh data from MySQL database

## Database & Backend

### Backend Server (Node.js + Express)
- REST API for all data operations
- MySQL database connection
- CRUD controllers for users, courses, enrollments, materials, meetings, library files
- Runs on port 3000 (Windows laptop IP: 192.168.1.205)

### MySQL Database (`educonnect_db`)
- **users** table: Teachers, students, admin accounts
- **courses** table: All courses with teacher assignments and payment tracking
  - `platform_fee`: USD amount teacher pays to app owner per course
  - `platform_fee_status`: Payment status (unpaid/paid)
  - `platform_fee_paid_at`: Timestamp when payment was made
- **enrollments** table: Student-course relationships
- **materials** table: Course learning materials
- **meetings** table: Live session links
- **library_files** table: Uploaded files and documents

### Backend Setup
See `WINDOWS-SETUP.md` for detailed Windows configuration instructions.

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Start backend server
node server.js
```

Server should run on: `http://192.168.1.205:3000`

### Database Connection
- Host: localhost (Windows laptop)
- Port: 3306
- Database: educonnect_db
- User: root
- Password: Liberty2025!

## Tech Stack

- **Frontend**: React Native 0.76.7
- **Framework**: Expo SDK 53
- **Platforms**: iOS, Android, Web (responsive)
- **Navigation**: React Navigation v7 (Native Stack & Bottom Tabs)
- **State Management**: Zustand with AsyncStorage persistence
- **Styling**: NativeWind (TailwindCSS for React Native) with responsive breakpoints
- **Web Runtime**: react-native-web for cross-platform compatibility
- **Video Calling**: react-native-webrtc with WebRTC for embedded meetings
- **Signaling**: socket.io-client for real-time communication
- **Icons**: Expo Vector Icons (Ionicons)
- **TypeScript**: Fully typed codebase
- **Backend**: Node.js + Express REST API
- **Database**: MySQL 8.0
- **API Client**: Axios with interceptors
- **Platform**: iOS-optimized, Windows backend server

## Project Structure

```
src/
├── screens/
│   ├── OnboardingScreen.tsx           # Role selection (Teacher/Student/Admin)
│   ├── teacher/
│   │   ├── TeacherCoursesScreen.tsx   # Teacher dashboard
│   │   ├── CreateCourseScreen.tsx     # Course creation form
│   │   ├── CourseDetailScreen.tsx     # Course overview
│   │   ├── ManageMaterialsScreen.tsx  # Materials management
│   │   ├── ManageMeetingsScreen.tsx   # Meeting management with embedded calls
│   │   └── VideoCallScreen.tsx        # Embedded video calling interface
│   ├── student/
│   │   ├── BrowseCoursesScreen.tsx    # Course discovery
│   │   ├── StudentCoursesScreen.tsx   # Enrolled courses
│   │   ├── StudentCourseDetailScreen.tsx # Course content access
│   │   └── EnrollmentScreen.tsx       # Payment & enrollment
│   └── admin/
│       ├── AdminLoginScreen.tsx       # Admin authentication
│       ├── AdminDashboardScreen.tsx   # Platform analytics & monitoring
│       ├── AdminPaymentDashboardScreen.tsx # Payment tracking & management
│       └── AdminPaymentSettingsScreen.tsx  # Configure platform fees
├── navigation/
│   └── RootNavigator.tsx              # Navigation setup with role routing
├── state/
│   └── appStore.ts                    # Zustand store
├── types/
│   └── index.ts                       # TypeScript types
├── config/
│   └── api.ts                         # Axios configuration & backend URL
└── services/
    ├── database-service.ts            # API service layer
    └── webrtc-service.ts              # WebRTC video calling service

backend/
├── server.js                          # Express server
├── config/
│   └── database.js                    # MySQL connection pool
├── controllers/                       # Request handlers
│   ├── userController.js
│   ├── courseController.js            # Includes payment status updates
│   ├── enrollmentController.js
│   ├── materialController.js
│   ├── meetingController.js
│   └── libraryController.js
├── routes/                            # API endpoints
│   ├── users.js
│   ├── courses.js                     # Includes /payment-status endpoint
│   ├── enrollments.js
│   ├── materials.js
│   ├── meetings.js
│   └── library.js
└── migrations/
    └── add_payment_tracking.sql       # Database schema for payment features
```

## User Roles

### Teacher Role
Teachers can create courses, upload materials, manage live sessions, and control what students can access.

### Student Role
Students can browse courses, enroll with payment, access materials, join live meetings, and watch recordings.

### Admin Role
Application owners can monitor all platform activity, view all users and courses, and track system-wide analytics. Access via dedicated admin login screen.

**Payment Management Features:**
- Set default platform fee (USD) for teacher courses
- Track total platform revenue from all teacher payments
- View payment status for each course (paid/unpaid)
- Mark teacher payments as paid when received
- Monitor unpaid courses and outstanding payments

## State Management

The app uses Zustand with AsyncStorage persistence to maintain:
- User profile and role
- Course catalog
- Course materials
- Meeting sessions
- Enrollment records

## Design Highlights

**Color Scheme:**
- Primary: Purple (#7C3AED) - Education theme
- Accent: Coral (#FF6B6B) - Call-to-action
- Success: Green - Enrollment status
- Neutral: Gray scale for content

**UI/UX:**
- Apple HIG-inspired design
- Smooth native animations
- Card-based layouts
- Clear information hierarchy
- Intuitive navigation patterns

## Future Enhancements

- Real-time chat between teachers and students
- Assignment submission system
- Progress tracking and certificates
- Push notifications for new materials/sessions
- Video player integration
- Search and filter functionality
- Course reviews and ratings
- Automated payment processing with Stripe integration
- Email notifications for payment reminders
- Payment history export and reporting

## Development

```bash
# Install dependencies
bun install

# Start development server (mobile)
bun start

# Start for specific platform
bun run ios       # Run on iOS simulator
bun run android   # Run on Android emulator
bun run web       # Run in web browser

# Type checking
bun run typecheck

# Linting
bun run lint
```

### Running on Web

To run EduConnect on web:

```bash
bun run web
```

This will start the development server and open the app in your default browser at `http://localhost:8081`.

**Web Features:**
- ✅ Fully responsive design with breakpoints (sm, md, lg, xl, 2xl)
- ✅ Optimized layouts for desktop screens
- ✅ All features available on mobile work on web
- ✅ Admin dashboard with full-width layouts
- ✅ Teacher and student dashboards adapted for larger screens
- ✅ Touch-friendly buttons and controls

**Note:** Some native features (camera, file uploads) may have limited functionality on web. The app primarily targets mobile but provides a complete administrative and browsing experience on web.

## Notes

This app includes a demo payment system. In production, integrate with payment processors like Stripe for secure transactions.

---

Built with React Native & Expo | Designed for iOS
