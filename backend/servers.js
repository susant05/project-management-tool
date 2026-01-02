const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

mongoose.connect("mongodb://127.0.0.1:27017/projectManager")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

app.get("/", (req, res) => {
  res.send("Project Management Backend Running");
});
const taskRoutes = require("./routes/taskRoutes");
app.use("/api/tasks", taskRoutes);


app.listen(5000, () => {
  console.log("Server running on port 5000");
});
