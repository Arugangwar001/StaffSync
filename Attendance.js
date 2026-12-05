const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema({
  employeeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Employee",
    required: true
  },
  date: {
    type: String,
    required: true
  },
  checkIn: Date,
  checkOut: Date,
  method: {
    type: String,
    enum: ["manual", "face", "qr", "gps", "virtual-biometric"]
  },
  status: {
    type: String,
    default: "Present"
  }
}, { timestamps: true });

attendanceSchema.index(
  { employeeId: 1, date: 1 },
  { unique: true }
);

module.exports = mongoose.model("Attendance", attendanceSchema);