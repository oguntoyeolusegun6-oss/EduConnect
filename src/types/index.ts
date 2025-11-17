export type UserRole = "teacher" | "student" | null;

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
}

export interface CourseMaterial {
  id: string;
  courseId: string;
  title: string;
  type: "document" | "video" | "link" | "recording";
  url: string;
  description?: string;
  isVisible: boolean; // Teacher controls visibility
  uploadedAt: number;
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
