const express = require("express");
const Leave = require("../models/Leave");

const { protect, authorize } =
  require("../middleware/authMiddleware");

const router = express.Router();

// Apply for leave
router.post("/", protect, async (req, res) => {

  try {

    const {
      employeeId,
      leaveType,
      startDate,
      endDate,
      reason
    } = req.body;

    if (
      !employeeId ||
      !leaveType ||
      !startDate ||
      !endDate
    ) {
      return res.status(400).json({
        message: "Please provide all required information"
      });
    }

    if (new Date(endDate) < new Date(startDate)) {
      return res.status(400).json({
        message: "End date cannot be before start date"
      });
    }

    const leave = await Leave.create({
      employeeId,
      leaveType,
      startDate,
      endDate,
      reason
    });

    res.status(201).json({
      message: "Leave application submitted",
      leave
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

// View leave requests
router.get("/", protect, authorize("admin", "hr"), async (req, res) => {

  try {

    const leaves = await Leave.find()
      .populate("employeeId", "name employeeId");

    res.json(leaves);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

// Approve or reject leave
router.patch("/:id/status", protect, authorize("admin", "hr"), async (req, res) => {

  try {

    const { status } = req.body;

    if (!["Approved", "Rejected"].includes(status)) {
      return res.status(400).json({
        message: "Invalid leave status"
      });
    }

    const leave = await Leave.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!leave) {
      return res.status(404).json({
        message: "Leave request not found"
      });
    }

    res.json({
      message: "Leave status updated",
      leave
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

module.exports = router;
