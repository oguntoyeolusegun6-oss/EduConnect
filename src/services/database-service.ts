import { api } from '../config/api';
import { User, Course, CourseMaterial, MeetingSession, Enrollment, LibraryFile } from '../types';

// ============================================
// USER SERVICES
// ============================================
export const userService = {
  create: async (user: User) => {
    const response = await api.post('/users', user);
    return response.data;
  },

  getAll: async () => {
    const response = await api.get('/users');
    return response.data;
  },

  getById: async (id: string) => {
    const response = await api.get(`/users/${id}`);
    return response.data;
  },

  getByTeacherCode: async (code: string) => {
    const response = await api.get(`/users/teacher-code/${code}`);
    return response.data;
  },

  getStudentsByTeacher: async (teacherId: string) => {
    const response = await api.get(`/users/teacher/${teacherId}/students`);
    return response.data;
  },

  update: async (id: string, userData: Partial<User>) => {
    const response = await api.put(`/users/${id}`, userData);
    return response.data;
  },

  delete: async (id: string) => {
    const response = await api.delete(`/users/${id}`);
    return response.data;
  },
};

// ============================================
// COURSE SERVICES
// ============================================
export const courseService = {
  create: async (course: Course) => {
    const response = await api.post('/courses', course);
    return response.data;
  },

  getAll: async () => {
    const response = await api.get('/courses');
    return response.data;
  },

  getById: async (id: string) => {
    const response = await api.get(`/courses/${id}`);
    return response.data;
  },

  getByTeacherId: async (teacherId: string) => {
    const response = await api.get(`/courses/teacher/${teacherId}`);
    return response.data;
  },

  getByCourseCode: async (code: string) => {
    const response = await api.get(`/courses/course-code/${code}`);
    return response.data;
  },

  getEnrolledStudents: async (courseId: string) => {
    const response = await api.get(`/courses/${courseId}/students`);
    return response.data;
  },

  update: async (id: string, courseData: Partial<Course>) => {
    const response = await api.put(`/courses/${id}`, courseData);
    return response.data;
  },

  delete: async (id: string) => {
    const response = await api.delete(`/courses/${id}`);
    return response.data;
  },
};

// ============================================
// ENROLLMENT SERVICES
// ============================================
export const enrollmentService = {
  create: async (enrollment: Enrollment) => {
    const response = await api.post('/enrollments', enrollment);
    return response.data;
  },

  getAll: async () => {
    const response = await api.get('/enrollments');
    return response.data;
  },

  getByStudentId: async (studentId: string) => {
    const response = await api.get(`/enrollments/student/${studentId}`);
    return response.data;
  },

  getByCourseId: async (courseId: string) => {
    const response = await api.get(`/enrollments/course/${courseId}`);
    return response.data;
  },

  updatePaymentStatus: async (id: string, status: 'pending' | 'paid') => {
    const response = await api.put(`/enrollments/${id}/payment`, { paymentStatus: status });
    return response.data;
  },

  delete: async (id: string) => {
    const response = await api.delete(`/enrollments/${id}`);
    return response.data;
  },
};

// ============================================
// MATERIAL SERVICES
// ============================================
export const materialService = {
  create: async (material: CourseMaterial) => {
    const response = await api.post('/materials', material);
    return response.data;
  },

  getByCourseId: async (courseId: string) => {
    const response = await api.get(`/materials/course/${courseId}`);
    return response.data;
  },

  getVisibleByCourseId: async (courseId: string) => {
    const response = await api.get(`/materials/course/${courseId}/visible`);
    return response.data;
  },

  update: async (id: string, materialData: Partial<CourseMaterial>) => {
    const response = await api.put(`/materials/${id}`, materialData);
    return response.data;
  },

  toggleVisibility: async (id: string) => {
    const response = await api.patch(`/materials/${id}/toggle-visibility`);
    return response.data;
  },

  delete: async (id: string) => {
    const response = await api.delete(`/materials/${id}`);
    return response.data;
  },
};

// ============================================
// MEETING SERVICES
// ============================================
export const meetingService = {
  create: async (meeting: MeetingSession) => {
    const response = await api.post('/meetings', meeting);
    return response.data;
  },

  getByCourseId: async (courseId: string) => {
    const response = await api.get(`/meetings/course/${courseId}`);
    return response.data;
  },

  update: async (id: string, meetingData: Partial<MeetingSession>) => {
    const response = await api.put(`/meetings/${id}`, meetingData);
    return response.data;
  },

  delete: async (id: string) => {
    const response = await api.delete(`/meetings/${id}`);
    return response.data;
  },
};

// ============================================
// LIBRARY FILE SERVICES
// ============================================
export const libraryService = {
  create: async (file: LibraryFile) => {
    const response = await api.post('/library-files', file);
    return response.data;
  },

  getByTeacherId: async (teacherId: string) => {
    const response = await api.get(`/library-files/teacher/${teacherId}`);
    return response.data;
  },

  addToCourse: async (fileId: string, courseId: string) => {
    const response = await api.post(`/library-files/${fileId}/add-to-course`, { courseId });
    return response.data;
  },

  update: async (id: string, fileData: Partial<LibraryFile>) => {
    const response = await api.put(`/library-files/${id}`, fileData);
    return response.data;
  },

  delete: async (id: string) => {
    const response = await api.delete(`/library-files/${id}`);
    return response.data;
  },
};
