
import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  status: { 
    type: String, 
    enum: ["pending", "in-progress", "completed"], 
    default: "pending" 
  },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // owner admin
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // user
}, { timestamps: true });

export default mongoose.model("Task", taskSchema);
