# Alternative: Using Supabase (Recommended for React Native)

Supabase is a Firebase alternative with PostgreSQL and built-in REST API. It's easier to integrate with React Native than setting up your own MySQL backend.

## Why Supabase?

✅ Built-in REST API - No backend server needed
✅ Real-time subscriptions
✅ Built-in authentication
✅ File storage included
✅ Free tier available
✅ Automatic API documentation
✅ Works directly from React Native

## Step 1: Create Supabase Project

1. Go to https://supabase.com
2. Sign up for free account
3. Create a new project
4. Wait for database to provision (~2 minutes)

## Step 2: Create Tables in Supabase

In Supabase Dashboard > SQL Editor, run this SQL:

```sql
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table
CREATE TABLE users (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    role TEXT CHECK (role IN ('teacher', 'student')) NOT NULL,
    teacher_code TEXT UNIQUE,
    assigned_teacher_id TEXT REFERENCES users(id) ON DELETE CASCADE,
    created_at BIGINT NOT NULL,
    updated_at BIGINT NOT NULL
);

-- Courses table
CREATE TABLE courses (
    id TEXT PRIMARY KEY,
    teacher_id TEXT REFERENCES users(id) ON DELETE CASCADE NOT NULL,
    teacher_name TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    price DECIMAL(10,2) DEFAULT 0.00,
    duration TEXT NOT NULL,
    thumbnail TEXT,
    course_code TEXT UNIQUE NOT NULL,
    created_at BIGINT NOT NULL,
    updated_at BIGINT NOT NULL
);

-- Library files table
CREATE TABLE library_files (
    id TEXT PRIMARY KEY,
    teacher_id TEXT REFERENCES users(id) ON DELETE CASCADE NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    type TEXT CHECK (type IN ('document', 'video', 'file', 'folder')) NOT NULL,
    file_uri TEXT NOT NULL,
    file_name TEXT NOT NULL,
    file_size BIGINT NOT NULL,
    mime_type TEXT NOT NULL,
    uploaded_at BIGINT NOT NULL,
    tags JSONB
);

-- Course materials table
CREATE TABLE course_materials (
    id TEXT PRIMARY KEY,
    course_id TEXT REFERENCES courses(id) ON DELETE CASCADE NOT NULL,
    title TEXT NOT NULL,
    type TEXT CHECK (type IN ('document', 'video', 'link', 'recording', 'file')) NOT NULL,
    url TEXT NOT NULL,
    description TEXT,
    is_visible BOOLEAN DEFAULT TRUE,
    uploaded_at BIGINT NOT NULL,
    file_uri TEXT,
    file_name TEXT,
    file_size BIGINT,
    mime_type TEXT,
    from_library BOOLEAN DEFAULT FALSE,
    library_file_id TEXT REFERENCES library_files(id) ON DELETE SET NULL
);

-- Meeting sessions table
CREATE TABLE meeting_sessions (
    id TEXT PRIMARY KEY,
    course_id TEXT REFERENCES courses(id) ON DELETE CASCADE NOT NULL,
    title TEXT NOT NULL,
    meeting_url TEXT NOT NULL,
    scheduled_date BIGINT,
    recording_url TEXT,
    created_at BIGINT NOT NULL
);

-- Enrollments table
CREATE TABLE enrollments (
    id TEXT PRIMARY KEY,
    student_id TEXT REFERENCES users(id) ON DELETE CASCADE NOT NULL,
    course_id TEXT REFERENCES courses(id) ON DELETE CASCADE NOT NULL,
    enrolled_at BIGINT NOT NULL,
    payment_status TEXT CHECK (payment_status IN ('pending', 'paid')) DEFAULT 'pending',
    UNIQUE(student_id, course_id)
);

-- Create indexes
CREATE INDEX idx_users_teacher_code ON users(teacher_code);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_courses_teacher_id ON courses(teacher_id);
CREATE INDEX idx_courses_course_code ON courses(course_code);
CREATE INDEX idx_enrollments_student_id ON enrollments(student_id);
CREATE INDEX idx_enrollments_course_id ON enrollments(course_id);
```

## Step 3: Get API Credentials

1. Go to Project Settings > API
2. Copy your:
   - **Project URL** (e.g., https://xxxxx.supabase.co)
   - **Anon/Public Key** (safe to use in React Native)

## Step 4: Install Supabase in React Native

```bash
bun add @supabase/supabase-js
bun add react-native-url-polyfill
```

## Step 5: Create Supabase Client

Create `src/lib/supabase.ts`:

```typescript
import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'YOUR_SUPABASE_URL';
const supabaseAnonKey = 'YOUR_SUPABASE_ANON_KEY';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
```

## Step 6: Create Database Service

Create `src/services/database.ts`:

```typescript
import { supabase } from '../lib/supabase';
import { User, Course, Enrollment, CourseMaterial, MeetingSession } from '../types';

export const database = {
  // ============ USERS ============
  users: {
    create: async (user: User) => {
      const { data, error } = await supabase
        .from('users')
        .insert([user])
        .select();
      if (error) throw error;
      return data[0];
    },

    getByTeacherCode: async (code: string) => {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('teacher_code', code)
        .eq('role', 'teacher')
        .single();
      if (error) throw error;
      return data;
    },

    getById: async (id: string) => {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('id', id)
        .single();
      if (error) throw error;
      return data;
    },

    getAll: async () => {
      const { data, error } = await supabase
        .from('users')
        .select('*');
      if (error) throw error;
      return data;
    },
  },

  // ============ COURSES ============
  courses: {
    create: async (course: Course) => {
      const { data, error } = await supabase
        .from('courses')
        .insert([course])
        .select();
      if (error) throw error;
      return data[0];
    },

    getByCourseCode: async (code: string) => {
      const { data, error } = await supabase
        .from('courses')
        .select('*')
        .eq('course_code', code)
        .single();
      if (error) throw error;
      return data;
    },

    getByTeacherId: async (teacherId: string) => {
      const { data, error } = await supabase
        .from('courses')
        .select('*')
        .eq('teacher_id', teacherId);
      if (error) throw error;
      return data;
    },

    getAll: async () => {
      const { data, error } = await supabase
        .from('courses')
        .select('*');
      if (error) throw error;
      return data;
    },

    update: async (courseId: string, updates: Partial<Course>) => {
      const { data, error } = await supabase
        .from('courses')
        .update(updates)
        .eq('id', courseId)
        .select();
      if (error) throw error;
      return data[0];
    },

    delete: async (courseId: string) => {
      const { error } = await supabase
        .from('courses')
        .delete()
        .eq('id', courseId);
      if (error) throw error;
    },
  },

  // ============ ENROLLMENTS ============
  enrollments: {
    create: async (enrollment: Enrollment) => {
      const { data, error } = await supabase
        .from('enrollments')
        .insert([enrollment])
        .select();
      if (error) throw error;
      return data[0];
    },

    getByStudentId: async (studentId: string) => {
      const { data, error } = await supabase
        .from('enrollments')
        .select('*, courses(*)')
        .eq('student_id', studentId);
      if (error) throw error;
      return data;
    },

    getByCourseId: async (courseId: string) => {
      const { data, error } = await supabase
        .from('enrollments')
        .select('*, users(*)')
        .eq('course_id', courseId);
      if (error) throw error;
      return data;
    },
  },

  // ============ MATERIALS ============
  materials: {
    create: async (material: CourseMaterial) => {
      const { data, error } = await supabase
        .from('course_materials')
        .insert([material])
        .select();
      if (error) throw error;
      return data[0];
    },

    getByCourseId: async (courseId: string) => {
      const { data, error } = await supabase
        .from('course_materials')
        .select('*')
        .eq('course_id', courseId)
        .eq('is_visible', true);
      if (error) throw error;
      return data;
    },

    update: async (materialId: string, updates: Partial<CourseMaterial>) => {
      const { data, error } = await supabase
        .from('course_materials')
        .update(updates)
        .eq('id', materialId)
        .select();
      if (error) throw error;
      return data[0];
    },

    delete: async (materialId: string) => {
      const { error } = await supabase
        .from('course_materials')
        .delete()
        .eq('id', materialId);
      if (error) throw error;
    },
  },

  // ============ MEETINGS ============
  meetings: {
    create: async (meeting: MeetingSession) => {
      const { data, error } = await supabase
        .from('meeting_sessions')
        .insert([meeting])
        .select();
      if (error) throw error;
      return data[0];
    },

    getByCourseId: async (courseId: string) => {
      const { data, error } = await supabase
        .from('meeting_sessions')
        .select('*')
        .eq('course_id', courseId)
        .order('scheduled_date', { ascending: false });
      if (error) throw error;
      return data;
    },

    update: async (meetingId: string, updates: Partial<MeetingSession>) => {
      const { data, error } = await supabase
        .from('meeting_sessions')
        .update(updates)
        .eq('id', meetingId)
        .select();
      if (error) throw error;
      return data[0];
    },

    delete: async (meetingId: string) => {
      const { error } = await supabase
        .from('meeting_sessions')
        .delete()
        .eq('id', meetingId);
      if (error) throw error;
    },
  },
};
```

## Step 7: Update Your State Management

You can keep using Zustand but replace AsyncStorage with Supabase calls:

```typescript
// Example: Update setUser action
setUser: async (user) => {
  try {
    // Save to Supabase
    await database.users.create(user);
    // Update local state
    set({ user });
  } catch (error) {
    console.error('Error saving user:', error);
  }
},
```

## Step 8: Benefits Over MySQL

1. **No Backend Server Needed** - Direct database access from React Native
2. **Real-time Updates** - Listen to database changes
3. **Built-in File Storage** - Upload course materials directly
4. **Row Level Security** - Built-in security policies
5. **Auto-generated API** - REST and GraphQL endpoints
6. **Free Tier** - 500MB database, 1GB file storage, 2GB bandwidth

## Step 9: Enable Row Level Security

In Supabase SQL Editor:

```sql
-- Enable RLS on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE enrollments ENABLE ROW LEVEL SECURITY;
ALTER TABLE course_materials ENABLE ROW LEVEL SECURITY;
ALTER TABLE meeting_sessions ENABLE ROW LEVEL SECURITY;

-- Allow read access to authenticated users
CREATE POLICY "Allow read access" ON users FOR SELECT USING (true);
CREATE POLICY "Allow insert" ON users FOR INSERT WITH CHECK (true);

-- Add more policies as needed
```

## Cost Comparison

**Self-Hosted MySQL Backend:**
- VPS: $5-10/month
- Domain: $10/year
- SSL Certificate: Free (Let's Encrypt)
- Maintenance: Your time
- **Total: ~$60-120/year + your time**

**Supabase:**
- Free tier: $0/month (good for development/small apps)
- Pro tier: $25/month (production apps)
- **Total: $0-300/year, zero maintenance**

## Which Should You Choose?

**Choose MySQL + Backend if:**
- You already have MySQL experience
- You need full control
- You have specific MySQL features you need
- You want to minimize monthly costs at scale

**Choose Supabase if:**
- You want to move fast
- You don't want to manage a backend
- You need real-time features
- You're okay with monthly subscription
- You want built-in authentication and file storage

## Recommendation

For your React Native app, I **strongly recommend Supabase** because:
1. Much faster development
2. No backend server to maintain
3. Built-in features save time
4. Better developer experience
5. Scales automatically
