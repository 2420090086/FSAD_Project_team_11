const db = require("../config/db");

// ✅ CREATE GOAL
exports.createGoal = (req, res) => {
  const { subject_name, target_hours, week_start } = req.body;

  db.query(
    "INSERT INTO subjects (student_id, name) VALUES (?, ?)",
    [1, subject_name],
    (err, subjectResult) => {
      if (err) return res.status(500).send(err);

      const subject_id = subjectResult.insertId;

      db.query(
        "INSERT INTO goals (subject_id, target_hours, week_start) VALUES (?, ?, ?)",
        [subject_id, target_hours, week_start],
        (err) => {
          if (err) return res.status(500).send(err);

          res.send("Goal created successfully");
        }
      );
    }
  );
};

// ✅ DELETE GOAL
exports.deleteGoal = (req, res) => {
  const goalId = req.params.id;

  db.query("DELETE FROM goals WHERE id = ?", [goalId], (err) => {
    if (err) return res.status(500).send(err);

    res.send("Goal deleted successfully");
  });
};