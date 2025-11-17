const db = require('../config/database');

// Create material
exports.createMaterial = async (req, res) => {
  try {
    const {
      id, courseId, title, type, url, description, isVisible,
      uploadedAt, fileUri, fileName, fileSize, mimeType,
      fromLibrary, libraryFileId
    } = req.body;

    await db.query(
      `INSERT INTO course_materials (
        id, course_id, title, type, url, description, is_visible,
        uploaded_at, file_uri, file_name, file_size, mime_type,
        from_library, library_file_id
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id, courseId, title, type, url, description || null, isVisible !== false,
        uploadedAt, fileUri || null, fileName || null, fileSize || null,
        mimeType || null, fromLibrary || false, libraryFileId || null
      ]
    );

    res.status(201).json({
      message: 'Material created successfully',
      materialId: id
    });
  } catch (error) {
    console.error('Create material error:', error);
    res.status(500).json({ error: error.message });
  }
};

// Get materials by course ID
exports.getMaterialsByCourse = async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM course_materials WHERE course_id = ? ORDER BY uploaded_at DESC',
      [req.params.courseId]
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get visible materials by course ID
exports.getVisibleMaterialsByCourse = async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM course_materials WHERE course_id = ? AND is_visible = TRUE ORDER BY uploaded_at DESC',
      [req.params.courseId]
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update material
exports.updateMaterial = async (req, res) => {
  try {
    const { title, description, url, isVisible } = req.body;

    await db.query(
      'UPDATE course_materials SET title = ?, description = ?, url = ?, is_visible = ? WHERE id = ?',
      [title, description, url, isVisible, req.params.id]
    );

    res.json({ message: 'Material updated successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Toggle visibility
exports.toggleVisibility = async (req, res) => {
  try {
    await db.query(
      'UPDATE course_materials SET is_visible = NOT is_visible WHERE id = ?',
      [req.params.id]
    );

    res.json({ message: 'Visibility toggled successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete material
exports.deleteMaterial = async (req, res) => {
  try {
    await db.query('DELETE FROM course_materials WHERE id = ?', [req.params.id]);
    res.json({ message: 'Material deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
