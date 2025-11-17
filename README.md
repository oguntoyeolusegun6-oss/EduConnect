# EduConnect - Educational Platform App

A complete learning management system (LMS) built with React Native and Expo that connects teachers with students for online learning.

## Features

### For Teachers
- **Course Management**: Create and manage courses with pricing and duration
- **Materials Management**: Upload and share documents, videos, links, and recordings
- **Access Control**: Toggle visibility of materials for students
- **Live Sessions**: Add meeting links for live classes (Zoom, Google Meet, etc.)
- **Recording Storage**: Share session recordings with enrolled students
- **Student Tracking**: View enrollment numbers and manage course access

### For Students
- **Course Discovery**: Browse available courses from all teachers
- **Enrollment System**: Enroll in courses with payment processing
- **Access Materials**: View all shared course materials and resources
- **Join Live Sessions**: One-click access to meeting links
- **Watch Recordings**: Access all past session recordings
- **My Courses**: Track all enrolled courses in one place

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
