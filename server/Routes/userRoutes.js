import express from "express";
import { auth, checkRole } from "../Middleware/AuthMiddleware.js";
import User from "../models/User.js";
import bcrypt from "bcryptjs";


const router = express.Router();
// Only ownerAdmin can create users
router.post("/create", auth, checkRole(["ownerAdmin"]), async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await User.create({ name, email, password: hashedPassword, role });
    res.json(newUser);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
