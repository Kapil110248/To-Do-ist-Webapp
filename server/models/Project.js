const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  date: String,
  time: String,
  completed: { type: Boolean, default: false },
});

const projectSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    color: { type: String, default: "#007bff" },
    tasks: [taskSchema], // embedded tasks
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // user-specific projects
  },
  { timestamps: true }
);

module.exports = mongoose.model("Project", projectSchema);
