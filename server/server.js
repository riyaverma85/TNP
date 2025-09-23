import User from "./models/User.js";
import bcrypt from "bcryptjs";

const createDefaultAdmins = async () => {
  const ownerAdmin = await User.findOne({ role: "ownerAdmin" });
  if (!ownerAdmin) {
    await User.create({
      name: "Owner Admin",
      email: "owner@admin.com",
      password: await bcrypt.hash("123456", 10),
      role: "ownerAdmin"
    });
  }

  const normalAdmin = await User.findOne({ role: "normalAdmin" });
  if (!normalAdmin) {
    await User.create({
      name: "Normal Admin",
      email: "normal@admin.com",
      password: await bcrypt.hash("123456", 10),
      role: "normalAdmin"
    });
  }
};

createDefaultAdmins();
