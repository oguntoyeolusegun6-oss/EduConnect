# EduConnect - Educational Platform App

A complete learning management system (LMS) built with React Native and Expo that connects teachers with students for online learning. Each teacher gets their own unique invite code, and students can only access courses from their assigned teacher.

## Key Features

### 🎓 Unique Teacher Invite System
- Each teacher receives a unique 6-character invite code
- **Shareable Registration Links**: Generate direct links that auto-fill the teacher code
- **Per-Course Registration Links**: Each course has its own shareable link with course details
- Students can join via deep link or manual code entry
- Students only see courses from their assigned teacher
- Teachers can share via copy, native share, or link
- Complete isolation between different teacher classes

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
- **Live Sessions**: Add meeting links for live classes (Zoom, Google Meet, etc.)
- **Recording Storage**: Share session recordings with enrolled students
- **Student Tracking**: View enrollment numbers and manage course access

### For Students
- **Easy Registration**: Join via shareable link or teacher code
- **Teacher-Specific Access**: Join a specific teacher's class using their invite code or link
- **Course Discovery**: Browse available courses from your assigned teacher only
- **Enrollment System**: Enroll in courses with payment processing
- **Access Materials**: View all shared course materials, files, and resources
- **Download Files**: Access uploaded documents, PDFs, videos, and more
- **Join Live Sessions**: One-click access to meeting links
- **Watch Recordings**: Access all past session recordings
- **My Courses**: Track all enrolled courses in one place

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

## Tech Stack

- **Frontend**: React Native 0.76.7
- **Framework**: Expo SDK 53
- **Navigation**: React Navigation v7 (Native Stack & Bottom Tabs)
- **State Management**: Zustand with AsyncStorage persistence
- **Styling**: NativeWind (TailwindCSS for React Native)
- **Icons**: Expo Vector Icons (Ionicons)
- **TypeScript**: Fully typed codebase

## Project Structure

```
src/
├── screens/
│   ├── OnboardingScreen.tsx           # Role selection (Teacher/Student)
│   ├── teacher/
│   │   ├── TeacherCoursesScreen.tsx   # Teacher dashboard
│   │   ├── CreateCourseScreen.tsx     # Course creation form
│   │   ├── CourseDetailScreen.tsx     # Course overview
│   │   ├── ManageMaterialsScreen.tsx  # Materials management
│   │   └── ManageMeetingsScreen.tsx   # Meeting links management
│   └── student/
│       ├── BrowseCoursesScreen.tsx    # Course discovery
│       ├── StudentCoursesScreen.tsx   # Enrolled courses
│       ├── StudentCourseDetailScreen.tsx # Course content access
│       └── EnrollmentScreen.tsx       # Payment & enrollment
├── navigation/
│   └── RootNavigator.tsx              # Navigation setup
├── state/
│   └── appStore.ts                    # Zustand store
└── types/
    └── index.ts                       # TypeScript types

```

## User Roles

### Teacher Role
Teachers can create courses, upload materials, manage live sessions, and control what students can access.

### Student Role
Students can browse courses, enroll with payment, access materials, join live meetings, and watch recordings.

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

- Stripe payment integration
- Real-time chat between teachers and students
- Assignment submission system
- Progress tracking and certificates
- Push notifications for new materials/sessions
- Video player integration
- Search and filter functionality
- Course reviews and ratings

## Development

```bash
# Install dependencies
bun install

# Start development server
bun start

# Type checking
bun run typecheck

# Linting
bun run lint
```

## Notes

This app includes a demo payment system. In production, integrate with payment processors like Stripe for secure transactions.

---

Built with React Native & Expo | Designed for iOS
