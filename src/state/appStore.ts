import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  User,
  UserRole,
  Course,
  CourseMaterial,
  MeetingSession,
  Enrollment,
  LibraryFile,
} from "../types";

interface AppState {
  // User state
  user: User | null;
  allUsers: User[]; // Store all users to validate teacher codes
  setUser: (user: User) => void;
  setUserRole: (role: UserRole) => void;
  logout: () => void;
  findTeacherByCode: (code: string) => User | undefined;
  findCourseByCode: (code: string) => Course | undefined;

  // Courses
  courses: Course[];
  addCourse: (course: Course) => void;
  updateCourse: (courseId: string, updates: Partial<Course>) => void;
  deleteCourse: (courseId: string) => void;
  enrollInCourse: (courseId: string, studentId: string) => void;

  // Materials
  materials: CourseMaterial[];
  addMaterial: (material: CourseMaterial) => void;
  updateMaterial: (materialId: string, updates: Partial<CourseMaterial>) => void;
  deleteMaterial: (materialId: string) => void;
  toggleMaterialVisibility: (materialId: string) => void;

  // File Library
  libraryFiles: LibraryFile[];
  addLibraryFile: (file: LibraryFile) => void;
  updateLibraryFile: (fileId: string, updates: Partial<LibraryFile>) => void;
  deleteLibraryFile: (fileId: string) => void;
  addLibraryFileToCourse: (fileId: string, courseId: string) => void;

  // Meetings
  meetings: MeetingSession[];
  addMeeting: (meeting: MeetingSession) => void;
  updateMeeting: (meetingId: string, updates: Partial<MeetingSession>) => void;
  deleteMeeting: (meetingId: string) => void;

  // Enrollments
  enrollments: Enrollment[];
  addEnrollment: (enrollment: Enrollment) => void;
  updateEnrollmentPayment: (enrollmentId: string, status: "pending" | "paid") => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Initial state
      user: null,
      allUsers: [],
      courses: [],
      materials: [],
      meetings: [],
      enrollments: [],
      libraryFiles: [],

      // User actions
      setUser: (user) =>
        set((state) => ({
          user,
          allUsers: state.allUsers.some((u) => u.id === user.id)
            ? state.allUsers.map((u) => (u.id === user.id ? user : u))
            : [...state.allUsers, user],
        })),
      setUserRole: (role) =>
        set((state) => ({
          user: state.user ? { ...state.user, role } : null,
        })),
      logout: () => set({ user: null }),
      findTeacherByCode: (code) => {
        const state = get();
        return state.allUsers.find(
          (u) => u.role === "teacher" && u.teacherCode === code
        );
      },
      findCourseByCode: (code) => {
        const state = get();
        return state.courses.find((c) => c.courseCode === code);
      },

      // Course actions
      addCourse: (course) =>
        set((state) => ({ courses: [...state.courses, course] })),
      updateCourse: (courseId, updates) =>
        set((state) => ({
          courses: state.courses.map((c) =>
            c.id === courseId ? { ...c, ...updates } : c
          ),
        })),
      deleteCourse: (courseId) =>
        set((state) => ({
          courses: state.courses.filter((c) => c.id !== courseId),
        })),
      enrollInCourse: (courseId, studentId) =>
        set((state) => ({
          courses: state.courses.map((c) =>
            c.id === courseId
              ? { ...c, enrolledStudents: [...c.enrolledStudents, studentId] }
              : c
          ),
        })),

      // Material actions
      addMaterial: (material) =>
        set((state) => ({ materials: [...state.materials, material] })),
      updateMaterial: (materialId, updates) =>
        set((state) => ({
          materials: state.materials.map((m) =>
            m.id === materialId ? { ...m, ...updates } : m
          ),
        })),
      deleteMaterial: (materialId) =>
        set((state) => ({
          materials: state.materials.filter((m) => m.id !== materialId),
        })),
      toggleMaterialVisibility: (materialId) =>
        set((state) => ({
          materials: state.materials.map((m) =>
            m.id === materialId ? { ...m, isVisible: !m.isVisible } : m
          ),
        })),

      // Library file actions
      addLibraryFile: (file) =>
        set((state) => ({ libraryFiles: [...state.libraryFiles, file] })),
      updateLibraryFile: (fileId, updates) =>
        set((state) => ({
          libraryFiles: state.libraryFiles.map((f) =>
            f.id === fileId ? { ...f, ...updates } : f
          ),
        })),
      deleteLibraryFile: (fileId) =>
        set((state) => ({
          libraryFiles: state.libraryFiles.filter((f) => f.id !== fileId),
        })),
      addLibraryFileToCourse: (fileId, courseId) =>
        set((state) => {
          const libraryFile = state.libraryFiles.find((f) => f.id === fileId);
          if (!libraryFile) return state;

          // Update library file to track this course
          const updatedLibraryFiles = state.libraryFiles.map((f) =>
            f.id === fileId
              ? { ...f, usedInCourses: [...f.usedInCourses, courseId] }
              : f
          );

          // Create a new material from the library file
          const newMaterial: CourseMaterial = {
            id: `material_${Date.now()}`,
            courseId,
            title: libraryFile.title,
            type: libraryFile.type === "folder" ? "file" : libraryFile.type,
            url: libraryFile.fileUri,
            description: libraryFile.description,
            isVisible: true,
            uploadedAt: Date.now(),
            fileUri: libraryFile.fileUri,
            fileName: libraryFile.fileName,
            fileSize: libraryFile.fileSize,
            mimeType: libraryFile.mimeType,
            fromLibrary: true,
            libraryFileId: fileId,
          };

          return {
            libraryFiles: updatedLibraryFiles,
            materials: [...state.materials, newMaterial],
          };
        }),

      // Meeting actions
      addMeeting: (meeting) =>
        set((state) => ({ meetings: [...state.meetings, meeting] })),
      updateMeeting: (meetingId, updates) =>
        set((state) => ({
          meetings: state.meetings.map((m) =>
            m.id === meetingId ? { ...m, ...updates } : m
          ),
        })),
      deleteMeeting: (meetingId) =>
        set((state) => ({
          meetings: state.meetings.filter((m) => m.id !== meetingId),
        })),

      // Enrollment actions
      addEnrollment: (enrollment) =>
        set((state) => ({ enrollments: [...state.enrollments, enrollment] })),
      updateEnrollmentPayment: (enrollmentId, status) =>
        set((state) => ({
          enrollments: state.enrollments.map((e) =>
            e.id === enrollmentId ? { ...e, paymentStatus: status } : e
          ),
        })),
    }),
    {
      name: "app-storage",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
