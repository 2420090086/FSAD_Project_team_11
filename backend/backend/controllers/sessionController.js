const db = require("../config/db");

exports.logSession = (req, res) => {
  const { subject_id, date, actual_hours, notes } = req.body;

  db.query(
    "INSERT INTO study_sessions (subject_id, date, actual_hours, notes, status) VALUES (?, ?, ?, ?, 'completed')",
    [subject_id, date, actual_hours, notes],
    (err) => {
      if (err) return res.send(err);
      res.send("Session logged");
    }
  );
};