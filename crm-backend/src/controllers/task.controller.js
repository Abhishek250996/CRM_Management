import Task from "../models/Task.js";

/* ================= CREATE TASK ================= */
export const createTask = async (req, res) => {
  try {
    const task = await Task.create({
      ...req.body,
      user: req.user.id, // ✅ FIXED
    });

    res.status(201).json(task);
  } catch (err) {
    console.error("Create task error:", err);
    res.status(500).json({ message: "Failed to create task" });
  }
};

/* ================= GET ALL TASKS ================= */
export const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({
      user: req.user.id, // ✅ SAME FIELD
    }).sort({ createdAt: -1 });

    res.json(tasks);
  } catch (err) {
    console.error("Fetch tasks error:", err);
    res.status(500).json({ message: "Failed to load tasks" });
  }
};

/* ================= GET SINGLE TASK ================= */
export const getTaskById = async (req, res) => {
  try {
    const task = await Task.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json(task);
  } catch (err) {
    res.status(500).json({ message: "Failed to load task" });
  }
};

/* ================= UPDATE TASK ================= */
export const updateTask = async (req, res) => {
  try {
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      req.body,
      { new: true }
    );

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json(task);
  } catch (err) {
    res.status(500).json({ message: "Failed to update task" });
  }
};

/* ================= DELETE TASK ================= */
export const deleteTask = async (req, res) => {
  try {
    await Task.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    res.json({ message: "Task deleted" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete task" });
  }
};

/* ================= TASK STATS ================= */
export const getTaskStats = async (req, res) => {
  try {
    const user = req.user.id;

    const total = await Task.countDocuments({ user });
    const pending = await Task.countDocuments({ user, status: "Pending" });
    const inProgress = await Task.countDocuments({
      user,
      status: "In Progress",
    });
    const completed = await Task.countDocuments({
      user,
      status: "Completed",
    });

    res.json({
      total,
      pending,
      inProgress,
      completed,
    });
  } catch (err) {
    res.status(500).json({ message: "Failed to load stats" });
  }
};
