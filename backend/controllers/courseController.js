const db = require('../config/database');

// Create course
exports.createCourse = async (req, res) => {
  try {
    const { id, teacherId, teacherName, title, description, price, duration, thumbnail, courseCode, platformFee } = req.body;
    const now = Date.now();

    await db.query(
      'INSERT INTO courses (id, teacher_id, teacher_name, title, description, price, duration, thumbnail, course_code, platform_fee, platform_fee_status, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [id, teacherId, teacherName, title, description, price, duration, thumbnail || null, courseCode, platformFee || 0, 'unpaid', now, now]
    );

    res.status(201).json({
      message: 'Course created successfully',
      courseId: id
    });
  } catch (error) {
    console.error('Create course error:', error);
    res.status(500).json({ error: error.message });
  }
};

// Get all courses
exports.getAllCourses = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM courses ORDER BY created_at DESC');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get course by ID
exports.getCourseById = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM courses WHERE id = ?', [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Course not found' });
    }
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get courses by teacher ID
exports.getCoursesByTeacher = async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM courses WHERE teacher_id = ? ORDER BY created_at DESC',
      [req.params.teacherId]
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get course by course code
exports.getCourseByCourseCode = async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM courses WHERE course_code = ?',
      [req.params.code]
    );
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Course not found' });
    }
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get enrolled students for a course
exports.getEnrolledStudents = async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT u.* FROM users u
       INNER JOIN enrollments e ON u.id = e.student_id
       WHERE e.course_id = ?`,
      [req.params.id]
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update course
exports.updateCourse = async (req, res) => {
  try {
    const { title, description, price, duration, thumbnail } = req.body;
    const now = Date.now();

    await db.query(
      'UPDATE courses SET title = ?, description = ?, price = ?, duration = ?, thumbnail = ?, updated_at = ? WHERE id = ?',
      [title, description, price, duration, thumbnail, now, req.params.id]
    );

    res.json({ message: 'Course updated successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete course
exports.deleteCourse = async (req, res) => {
  try {
    await db.query('DELETE FROM courses WHERE id = ?', [req.params.id]);
    res.json({ message: 'Course deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update payment status
exports.updatePaymentStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const now = Date.now();

    await db.query(
      'UPDATE courses SET platform_fee_status = ?, platform_fee_paid_at = ? WHERE id = ?',
      [status, status === 'paid' ? now : null, req.params.id]
    );

    res.json({ message: 'Payment status updated successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
