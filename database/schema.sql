-- EduConnect Database Schema
-- MySQL Database Schema for Teacher-Student Educational Platform
-- Created: 2025

-- Drop existing tables (in reverse order of dependencies)
DROP TABLE IF EXISTS enrollments;
DROP TABLE IF EXISTS meeting_sessions;
DROP TABLE IF EXISTS course_materials;
DROP TABLE IF EXISTS library_files;
DROP TABLE IF EXISTS courses;
DROP TABLE IF EXISTS users;

-- =============================================
-- Users Table (Teachers and Students)
-- =============================================
CREATE TABLE users (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    role ENUM('teacher', 'student') NOT NULL,
    teacher_code VARCHAR(6) UNIQUE,
    assigned_teacher_id VARCHAR(50),
    created_at BIGINT NOT NULL,
    updated_at BIGINT NOT NULL,
    INDEX idx_teacher_code (teacher_code),
    INDEX idx_assigned_teacher (assigned_teacher_id),
    INDEX idx_email (email),
    INDEX idx_role (role),
    FOREIGN KEY (assigned_teacher_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================
-- Courses Table
-- =============================================
CREATE TABLE courses (
    id VARCHAR(50) PRIMARY KEY,
    teacher_id VARCHAR(50) NOT NULL,
    teacher_name VARCHAR(255) NOT NULL,
    title VARCHAR(500) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    duration VARCHAR(100) NOT NULL,
    thumbnail VARCHAR(500),
    course_code VARCHAR(6) UNIQUE NOT NULL,
    created_at BIGINT NOT NULL,
    updated_at BIGINT NOT NULL,
    INDEX idx_teacher_id (teacher_id),
    INDEX idx_course_code (course_code),
    INDEX idx_created_at (created_at),
    FOREIGN KEY (teacher_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================
-- Library Files Table (Teacher's Personal Library)
-- =============================================
CREATE TABLE library_files (
    id VARCHAR(50) PRIMARY KEY,
    teacher_id VARCHAR(50) NOT NULL,
    title VARCHAR(500) NOT NULL,
    description TEXT,
    type ENUM('document', 'video', 'file', 'folder') NOT NULL,
    file_uri TEXT NOT NULL,
    file_name VARCHAR(500) NOT NULL,
    file_size BIGINT NOT NULL,
    mime_type VARCHAR(255) NOT NULL,
    uploaded_at BIGINT NOT NULL,
    tags JSON,
    INDEX idx_teacher_id (teacher_id),
    INDEX idx_type (type),
    INDEX idx_uploaded_at (uploaded_at),
    FOREIGN KEY (teacher_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================
-- Course Materials Table
-- =============================================
CREATE TABLE course_materials (
    id VARCHAR(50) PRIMARY KEY,
    course_id VARCHAR(50) NOT NULL,
    title VARCHAR(500) NOT NULL,
    type ENUM('document', 'video', 'link', 'recording', 'file') NOT NULL,
    url TEXT NOT NULL,
    description TEXT,
    is_visible BOOLEAN NOT NULL DEFAULT TRUE,
    uploaded_at BIGINT NOT NULL,
    file_uri TEXT,
    file_name VARCHAR(500),
    file_size BIGINT,
    mime_type VARCHAR(255),
    from_library BOOLEAN DEFAULT FALSE,
    library_file_id VARCHAR(50),
    INDEX idx_course_id (course_id),
    INDEX idx_type (type),
    INDEX idx_is_visible (is_visible),
    INDEX idx_uploaded_at (uploaded_at),
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
    FOREIGN KEY (library_file_id) REFERENCES library_files(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================
-- Meeting Sessions Table
-- =============================================
CREATE TABLE meeting_sessions (
    id VARCHAR(50) PRIMARY KEY,
    course_id VARCHAR(50) NOT NULL,
    title VARCHAR(500) NOT NULL,
    meeting_url TEXT NOT NULL,
    scheduled_date BIGINT,
    recording_url TEXT,
    created_at BIGINT NOT NULL,
    INDEX idx_course_id (course_id),
    INDEX idx_scheduled_date (scheduled_date),
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================
-- Enrollments Table
-- =============================================
CREATE TABLE enrollments (
    id VARCHAR(50) PRIMARY KEY,
    student_id VARCHAR(50) NOT NULL,
    course_id VARCHAR(50) NOT NULL,
    enrolled_at BIGINT NOT NULL,
    payment_status ENUM('pending', 'paid') NOT NULL DEFAULT 'pending',
    INDEX idx_student_id (student_id),
    INDEX idx_course_id (course_id),
    INDEX idx_enrolled_at (enrolled_at),
    INDEX idx_payment_status (payment_status),
    UNIQUE KEY unique_enrollment (student_id, course_id),
    FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================
-- Library File Usage Junction Table
-- =============================================
CREATE TABLE library_file_usage (
    id INT AUTO_INCREMENT PRIMARY KEY,
    library_file_id VARCHAR(50) NOT NULL,
    course_id VARCHAR(50) NOT NULL,
    added_at BIGINT NOT NULL,
    INDEX idx_library_file_id (library_file_id),
    INDEX idx_course_id (course_id),
    UNIQUE KEY unique_usage (library_file_id, course_id),
    FOREIGN KEY (library_file_id) REFERENCES library_files(id) ON DELETE CASCADE,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================
-- Sample Data (Optional - for testing)
-- =============================================

-- Sample Teacher
INSERT INTO users (id, name, email, role, teacher_code, assigned_teacher_id, created_at, updated_at) VALUES
('teacher_001', 'Dr. Sarah Johnson', 'sarah.johnson@educonnect.com', 'teacher', 'ABC123', NULL, UNIX_TIMESTAMP() * 1000, UNIX_TIMESTAMP() * 1000);

-- Sample Student
INSERT INTO users (id, name, email, role, teacher_code, assigned_teacher_id, created_at, updated_at) VALUES
('student_001', 'John Doe', 'john.doe@student.com', 'student', NULL, 'teacher_001', UNIX_TIMESTAMP() * 1000, UNIX_TIMESTAMP() * 1000);

-- Sample Course
INSERT INTO courses (id, teacher_id, teacher_name, title, description, price, duration, thumbnail, course_code, created_at, updated_at) VALUES
('course_001', 'teacher_001', 'Dr. Sarah Johnson', 'Introduction to React Native', 'Learn mobile app development with React Native and Expo', 99.00, '8 weeks', NULL, 'RN2024', UNIX_TIMESTAMP() * 1000, UNIX_TIMESTAMP() * 1000);

-- Sample Enrollment
INSERT INTO enrollments (id, student_id, course_id, enrolled_at, payment_status) VALUES
('enrollment_001', 'student_001', 'course_001', UNIX_TIMESTAMP() * 1000, 'paid');

-- =============================================
-- Useful Queries
-- =============================================

-- Get all students for a specific teacher
-- SELECT * FROM users WHERE assigned_teacher_id = 'teacher_001' AND role = 'student';

-- Get all courses by a specific teacher
-- SELECT * FROM courses WHERE teacher_id = 'teacher_001';

-- Get all enrolled students for a course
-- SELECT u.* FROM users u
-- INNER JOIN enrollments e ON u.id = e.student_id
-- WHERE e.course_id = 'course_001';

-- Get all courses a student is enrolled in
-- SELECT c.* FROM courses c
-- INNER JOIN enrollments e ON c.id = e.course_id
-- WHERE e.student_id = 'student_001';

-- Find teacher by teacher code
-- SELECT * FROM users WHERE teacher_code = 'ABC123' AND role = 'teacher';

-- Find course by course code
-- SELECT * FROM courses WHERE course_code = 'RN2024';

-- Get all materials for a course
-- SELECT * FROM course_materials WHERE course_id = 'course_001' AND is_visible = TRUE;

-- Get all meetings for a course
-- SELECT * FROM meeting_sessions WHERE course_id = 'course_001' ORDER BY scheduled_date DESC;
