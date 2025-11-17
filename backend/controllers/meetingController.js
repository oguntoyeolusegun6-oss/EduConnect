const db = require('../config/database');

// Create meeting
exports.createMeeting = async (req, res) => {
  try {
    const { id, courseId, title, meetingUrl, scheduledDate, recordingUrl } = req.body;
    const now = Date.now();

    await db.query(
      'INSERT INTO meeting_sessions (id, course_id, title, meeting_url, scheduled_date, recording_url, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [id, courseId, title, meetingUrl, scheduledDate || null, recordingUrl || null, now]
    );

    res.status(201).json({
      message: 'Meeting created successfully',
      meetingId: id
    });
  } catch (error) {
    console.error('Create meeting error:', error);
    res.status(500).json({ error: error.message });
  }
};

// Get meetings by course ID
exports.getMeetingsByCourse = async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM meeting_sessions WHERE course_id = ? ORDER BY scheduled_date DESC',
      [req.params.courseId]
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update meeting
exports.updateMeeting = async (req, res) => {
  try {
    const { title, meetingUrl, scheduledDate, recordingUrl } = req.body;

    await db.query(
      'UPDATE meeting_sessions SET title = ?, meeting_url = ?, scheduled_date = ?, recording_url = ? WHERE id = ?',
      [title, meetingUrl, scheduledDate, recordingUrl, req.params.id]
    );

    res.json({ message: 'Meeting updated successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete meeting
exports.deleteMeeting = async (req, res) => {
  try {
    await db.query('DELETE FROM meeting_sessions WHERE id = ?', [req.params.id]);
    res.json({ message: 'Meeting deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
