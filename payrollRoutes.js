const express = require("express");
const Payroll = require("../models/Payroll");

const { protect, authorize } =
  require("../middleware/authMiddleware");

const router = express.Router();

// Create payroll
router.post("/", protect, authorize("admin", "hr"), async (req, res) => {

  try {

    const {
      employeeId,
      month,
      basicSalary,
      allowances = 0,
      deductions = 0
    } = req.body;

    if (
      !employeeId ||
      !month ||
      basicSalary === undefined
    ) {
      return res.status(400).json({
        message: "Missing payroll information"
      });
    }

    if (
      !Number.isFinite(Number(basicSalary)) ||
      !Number.isFinite(Number(allowances)) ||
      !Number.isFinite(Number(deductions)) ||
      Number(basicSalary) < 0 ||
      Number(allowances) < 0 ||
      Number(deductions) < 0
    ) {
      return res.status(400).json({
        message: "Invalid salary amounts"
      });
    }

    const netSalary =
      Number(basicSalary) +
      Number(allowances) -
      Number(deductions);

    if (netSalary < 0) {
      return res.status(400).json({
        message: "Deductions cannot exceed total earnings"
      });
    }

    const payroll = await Payroll.create({
      employeeId,
      month,
      basicSalary,
      allowances,
      deductions,
      netSalary
    });

    res.status(201).json({
      message: "Payroll generated successfully",
      payroll
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

// View payroll
router.get("/", protect, authorize("admin", "hr"), async (req, res) => {

  try {

    const payroll = await Payroll.find()
      .populate("employeeId", "name employeeId");

    res.json(payroll);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

module.exports = router;