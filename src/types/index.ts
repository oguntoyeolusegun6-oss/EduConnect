export type UserRole = "teacher" | "student" | "admin" | null;

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  teacherCode?: string; // Unique code for teachers
  assignedTeacherId?: string; // For students - which teacher they belong to
}

export interface Course {
  id: string;
  teacherId: string;
  teacherName: string;
  title: string;
  description: string;
  price: number;
  duration: string; // e.g., "8 weeks", "3 months"
  thumbnail?: string;
  createdAt: number;
  enrolledStudents: string[]; // student IDs
  courseCode?: string; // Unique 6-character registration code for each course
  // Payment tracking for app owner charging teachers
  platformFee?: number; // USD amount that teacher must pay to app owner per course
  platformFeeStatus?: "unpaid" | "paid"; // Payment status
  platformFeePaidAt?: number; // Timestamp when payment was made
}

export interface CourseMaterial {
  id: string;
  courseId: string;
  title: string;
  type: "document" | "video" | "link" | "recording" | "file";
  url: string;
  description?: string;
  isVisible: boolean; // Teacher controls visibility
  uploadedAt: number;
  fileUri?: string; // Local file URI for uploaded files
  fileName?: string; // Original file name
  fileSize?: number; // File size in bytes
  mimeType?: string; // File MIME type
  fromLibrary?: boolean; // If this was added from teacher's library
  libraryFileId?: string; // Reference to library file if copied from library
}

// New: Teacher's personal file library
export interface LibraryFile {
  id: string;
  teacherId: string;
  title: string;
  description?: string;
  type: "document" | "video" | "file" | "folder";
  fileUri: string;
  fileName: string;
  fileSize: number;
  mimeType: string;
  uploadedAt: number;
  tags?: string[]; // For organization
  usedInCourses: string[]; // Track which courses use this file
}

export interface MeetingSession {
  id: string;
  courseId: string;
  title: string;
  meetingUrl: string;
  scheduledDate?: number;
  recordingUrl?: string;
}

export interface Enrollment {
  id: string;
  studentId: string;
  courseId: string;
  enrolledAt: number;
  paymentStatus: "pending" | "paid";
}
