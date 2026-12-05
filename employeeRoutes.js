const express = require("express");
const Employee = require("../models/Employee");

const { protect, authorize } =
  require("../middleware/authMiddleware");

const router = express.Router();

// Get all employees
router.get("/", protect, authorize("admin", "hr"), async (req, res) => {

  try {

    const employees = await Employee.find().sort({
      createdAt: -1
    });

    res.json(employees);

  } catch (error) {

    res.status(500).json({ message: error.message });

  }

});

// Add employee
router.post("/", protect, authorize("admin", "hr"), async (req, res) => {

  try {

    const employee = await Employee.create(req.body);

    res.status(201).json({
      message: "Employee added successfully",
      employee
    });

  } catch (error) {

    res.status(400).json({
      message: error.message
    });

  }

});

// Update employee
router.put("/:id", protect, authorize("admin", "hr"), async (req, res) => {

  try {

    const employee = await Employee.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found"
      });
    }

    res.json({
      message: "Employee updated",
      employee
    });

  } catch (error) {

    res.status(400).json({
      message: error.message
    });

  }

});

// Delete employee
router.delete("/:id", protect, authorize("admin"), async (req, res) => {

  try {

    const employee = await Employee.findByIdAndDelete(
      req.params.id
    );

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found"
      });
    }

    res.json({
      message: "Employee deleted successfully"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

module.exports = router;