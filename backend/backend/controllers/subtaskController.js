const db = require("../config/db");

// ADD SUBTASK
exports.addSubtask = (req, res) => {
  const { subject_id, title } = req.body;

  console.log("Incoming:", subject_id, title); // 🔍 debug

  if (!subject_id || !title) {
    return res.status(400).send("Missing subject_id or title");
  }

  db.query(
    "INSERT INTO subtasks (subject_id, title) VALUES (?, ?)",
    [subject_id, title],
    (err, result) => {
      if (err) {
        console.error("DB ERROR:", err);
        return res.status(500).json(err);
      }
      res.send("Subtask added");
    }
  );
};

// GET SUBTASKS
exports.getSubtasks = (req, res) => {
  const subjectId = req.params.subjectId;

  db.query(
    "SELECT * FROM subtasks WHERE subject_id = ?",
    [subjectId],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.json(result);
    }
  );
};

// TOGGLE
exports.toggleSubtask = (req, res) => {
  const id = req.params.id;

  db.query(
    "UPDATE subtasks SET completed = NOT completed WHERE id = ?",
    [id],
    (err) => {
      if (err) return res.status(500).send(err);
      res.send("Updated");
    }
  );
};