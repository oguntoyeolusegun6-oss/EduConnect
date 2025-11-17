const db = require('../config/database');

// Create user
exports.createUser = async (req, res) => {
  try {
    const { id, name, email, role, teacherCode, assignedTeacherId } = req.body;
    const now = Date.now();

    const [result] = await db.query(
      'INSERT INTO users (id, name, email, role, teacher_code, assigned_teacher_id, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [id, name, email, role, teacherCode || null, assignedTeacherId || null, now, now]
    );

    res.status(201).json({
      message: 'User created successfully',
      userId: id
    });
  } catch (error) {
    console.error('Create user error:', error);
    res.status(500).json({ error: error.message });
  }
};

// Get all users
exports.getAllUsers = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM users');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get user by ID
exports.getUserById = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM users WHERE id = ?', [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get user by teacher code
exports.getUserByTeacherCode = async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM users WHERE teacher_code = ? AND role = ?',
      [req.params.code, 'teacher']
    );
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Teacher not found' });
    }
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get students by teacher ID
exports.getStudentsByTeacher = async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM users WHERE assigned_teacher_id = ? AND role = ?',
      [req.params.teacherId, 'student']
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update user
exports.updateUser = async (req, res) => {
  try {
    const { name, email } = req.body;
    const now = Date.now();

    await db.query(
      'UPDATE users SET name = ?, email = ?, updated_at = ? WHERE id = ?',
      [name, email, now, req.params.id]
    );

    res.json({ message: 'User updated successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete user
exports.deleteUser = async (req, res) => {
  try {
    await db.query('DELETE FROM users WHERE id = ?', [req.params.id]);
    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
