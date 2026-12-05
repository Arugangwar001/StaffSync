require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

async function createAdmin() {

  try {

    await mongoose.connect(process.env.MONGO_URI);

    const email = "admin@staffsync.com";

    const existing = await User.findOne({ email });

    if (existing) {
      console.log("Admin account already exists");
      return;
    }

    const hashedPassword = await bcrypt.hash(
      "Admin@12345",
      12
    );

    await User.create({
      name: "StaffSync Admin",
      email,
      password: hashedPassword,
      role: "admin"
    });

    console.log("Admin account created successfully");

  } catch (error) {

    console.log(error.message);

  } finally {

    await mongoose.disconnect();

  }

}

createAdmin();