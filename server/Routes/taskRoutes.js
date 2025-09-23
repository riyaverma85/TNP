import express from "express";
import Task from "../models/Task.js";
import { auth, checkRole } from "../Middleware/AuthMiddleware.js";

const router = express.Router();

// Owner Admin can create task
router.post("/create", auth, checkRole(["ownerAdmin"]), async (req, res) => {
  try {
    const task = await Task.create({ ...req.body, createdBy: req.user._id });
    res.json(task);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Owner Admin can edit/update/delete
router.put("/:id", auth, checkRole(["ownerAdmin"]), async (req, res) => {
  const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(task);
});

router.delete("/:id", auth, checkRole(["ownerAdmin"]), async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: "Task deleted" });
});

// Normal Admin can only assign task to user
router.put("/assign/:id", auth, checkRole(["ownerAdmin", "normalAdmin"]), async (req, res) => {
  const task = await Task.findByIdAndUpdate(req.params.id, { assignedTo: req.body.userId }, { new: true });
  res.json(task);
});

// User submit task (update status)
router.put("/submit/:id", auth, checkRole(["user"]), async (req, res) => {
  const task = await Task.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
  res.json(task);
});

// Pagination, Search, Sorting
router.get("/", auth, async (req, res) => {
  const { page = 1, limit = 5, search = "", sortBy = "createdAt", order = "desc" } = req.query;
  const query = { title: { $regex: search, $options: "i" } };

  const tasks = await Task.find(query)
    .populate("assignedTo", "name email")
    .populate("createdBy", "name email")
    .sort({ [sortBy]: order === "desc" ? -1 : 1 })
    .skip((page - 1) * limit)
    .limit(parseInt(limit));

  const count = await Task.countDocuments(query);

  res.json({
    total: count,
    page: parseInt(page),
    pages: Math.ceil(count / limit),
    tasks
  });
});

export default router;
