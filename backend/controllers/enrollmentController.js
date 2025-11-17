const db = require('../config/database');

// Create enrollment
exports.createEnrollment = async (req, res) => {
  try {
    const { id, studentId, courseId, enrolledAt, paymentStatus } = req.body;

    await db.query(
      'INSERT INTO enrollments (id, student_id, course_id, enrolled_at, payment_status) VALUES (?, ?, ?, ?, ?)',
      [id, studentId, courseId, enrolledAt, paymentStatus || 'pending']
    );

    res.status(201).json({
      message: 'Enrollment created successfully',
      enrollmentId: id
    });
  } catch (error) {
    console.error('Create enrollment error:', error);
    res.status(500).json({ error: error.message });
  }
};

// Get all enrollments
exports.getAllEnrollments = async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT e.*, u.name as student_name, u.email as student_email, c.title as course_title
       FROM enrollments e
       INNER JOIN users u ON e.student_id = u.id
       INNER JOIN courses c ON e.course_id = c.id
       ORDER BY e.enrolled_at DESC`
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get enrollments by student ID
exports.getEnrollmentsByStudent = async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT e.*, c.* FROM enrollments e
       INNER JOIN courses c ON e.course_id = c.id
       WHERE e.student_id = ?
       ORDER BY e.enrolled_at DESC`,
      [req.params.studentId]
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get enrollments by course ID
exports.getEnrollmentsByCourse = async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT e.*, u.* FROM enrollments e
       INNER JOIN users u ON e.student_id = u.id
       WHERE e.course_id = ?
       ORDER BY e.enrolled_at DESC`,
      [req.params.courseId]
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update payment status
exports.updatePaymentStatus = async (req, res) => {
  try {
    const { paymentStatus } = req.body;

    await db.query(
      'UPDATE enrollments SET payment_status = ? WHERE id = ?',
      [paymentStatus, req.params.id]
    );

    res.json({ message: 'Payment status updated successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete enrollment
exports.deleteEnrollment = async (req, res) => {
  try {
    await db.query('DELETE FROM enrollments WHERE id = ?', [req.params.id]);
    res.json({ message: 'Enrollment deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
