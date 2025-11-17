const db = require('../config/database');

// Create library file
exports.createLibraryFile = async (req, res) => {
  try {
    const {
      id, teacherId, title, description, type, fileUri,
      fileName, fileSize, mimeType, uploadedAt, tags
    } = req.body;

    await db.query(
      `INSERT INTO library_files (
        id, teacher_id, title, description, type, file_uri,
        file_name, file_size, mime_type, uploaded_at, tags
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id, teacherId, title, description || null, type, fileUri,
        fileName, fileSize, mimeType, uploadedAt, JSON.stringify(tags || [])
      ]
    );

    res.status(201).json({
      message: 'Library file created successfully',
      fileId: id
    });
  } catch (error) {
    console.error('Create library file error:', error);
    res.status(500).json({ error: error.message });
  }
};

// Get library files by teacher ID
exports.getLibraryFilesByTeacher = async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM library_files WHERE teacher_id = ? ORDER BY uploaded_at DESC',
      [req.params.teacherId]
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Add library file to course
exports.addLibraryFileToCourse = async (req, res) => {
  try {
    const { courseId } = req.body;
    const fileId = req.params.id;
    const now = Date.now();

    // Add to library_file_usage
    await db.query(
      'INSERT INTO library_file_usage (library_file_id, course_id, added_at) VALUES (?, ?, ?)',
      [fileId, courseId, now]
    );

    // Get library file details
    const [fileRows] = await db.query('SELECT * FROM library_files WHERE id = ?', [fileId]);
    if (fileRows.length === 0) {
      return res.status(404).json({ error: 'Library file not found' });
    }

    const file = fileRows[0];

    // Create course material from library file
    const materialId = `material_${Date.now()}`;
    await db.query(
      `INSERT INTO course_materials (
        id, course_id, title, type, url, description, is_visible,
        uploaded_at, file_uri, file_name, file_size, mime_type,
        from_library, library_file_id
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        materialId, courseId, file.title,
        file.type === 'folder' ? 'file' : file.type,
        file.file_uri, file.description, true, now,
        file.file_uri, file.file_name, file.file_size, file.mime_type,
        true, fileId
      ]
    );

    res.json({
      message: 'Library file added to course successfully',
      materialId
    });
  } catch (error) {
    console.error('Add library file to course error:', error);
    res.status(500).json({ error: error.message });
  }
};

// Update library file
exports.updateLibraryFile = async (req, res) => {
  try {
    const { title, description, tags } = req.body;

    await db.query(
      'UPDATE library_files SET title = ?, description = ?, tags = ? WHERE id = ?',
      [title, description, JSON.stringify(tags), req.params.id]
    );

    res.json({ message: 'Library file updated successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete library file
exports.deleteLibraryFile = async (req, res) => {
  try {
    await db.query('DELETE FROM library_files WHERE id = ?', [req.params.id]);
    res.json({ message: 'Library file deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
