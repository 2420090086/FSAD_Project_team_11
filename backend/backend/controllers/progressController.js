const db = require("../config/db");

exports.getProgress = (req, res) => {
  const studentId = req.params.studentId;

  const query = `
    SELECT 
      g.id,
      s.id AS subject_id,
      s.name AS subject_name,
      COALESCE(SUM(ss.actual_hours), 0) AS actual_hours,
      g.target_hours
    FROM subjects s
    JOIN goals g ON s.id = g.subject_id
    LEFT JOIN study_sessions ss ON s.id = ss.subject_id
    WHERE s.student_id = ?
    GROUP BY g.id, s.id, s.name, g.target_hours
  `;

  db.query(query, [studentId], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).send(err);
    }
    res.json(result);
  });
};