const express = require("express");
const cors = require("cors");

const goalRoutes = require("./routes/goalRoutes");
const progressRoutes = require("./routes/progressRoutes");
const subtaskRoutes = require("./routes/subtaskRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/goal", goalRoutes);
app.use("/progress", progressRoutes);
app.use("/subtasks", subtaskRoutes);

app.listen(5000, () => console.log("Server running on 5000"));