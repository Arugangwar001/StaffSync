const express = require("express");
const Attendance = require("../models/Attendance");
const Employee = require("../models/Employee");

const { protect, authorize } =
  require("../middleware/authMiddleware");

const router = express.Router();

// Check in
router.post("/check-in", protect, async (req, res) => {

  try {

    const {
      employeeId,
      method = "manual"
    } = req.body;

    if (!employeeId) {
      return res.status(400).json({
        message: "Employee ID required"
      });
    }

    const employee = await Employee.findById(employeeId);

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found"
      });
    }

    const date = new Date().toISOString().slice(0, 10);

    const existing = await Attendance.findOne({
      employeeId,
      date
    });

    if (existing) {
      return res.status(400).json({
        message: "Attendance already marked today"
      });
    }

    const attendance = await Attendance.create({
      employeeId,
      date,
      checkIn: new Date(),
      method,
      status: "Present"
    });

    res.status(201).json({
      message: "Attendance marked successfully",
      attendance
    });

  } catch (error) {

    if (error.code === 11000) {
      return res.status(409).json({
        message: "Attendance already exists"
      });
    }

    res.status(500).json({
      message: error.message
    });

  }

});

// Check out
router.post("/check-out", protect, async (req, res) => {

  try {

    const { employeeId } = req.body;

    const date = new Date().toISOString().slice(0, 10);

    const attendance = await Attendance.findOne({
      employeeId,
      date
    });

    if (!attendance) {
      return res.status(404).json({
        message: "Check-in record not found"
      });
    }

    if (attendance.checkOut) {
      return res.status(400).json({
        message: "Already checked out"
      });
    }

    attendance.checkOut = new Date();

    await attendance.save();

    res.json({
      message: "Check-out successful",
      attendance
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

// View attendance
router.get("/", protect, authorize("admin", "hr"), async (req, res) => {

  try {

    const records = await Attendance.find()
      .populate("employeeId", "name employeeId department")
      .sort({ createdAt: -1 });

    res.json(records);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

module.exports = router;