const express = require("express");
const router = express.Router();
const { getDashboardStats } = require("../controllers/complaint.controller");
const { protect } = require("../../auth-service/middleware/auth.middleware");
const {
  createComplaint,
  getComplaints,
  updateStatus
} = require("../controllers/complaint.controller");

router.post("/", createComplaint);
router.post("/", protect, createComplaint);
router.get("/", getComplaints);
router.get("/stats", getDashboardStats);
router.patch("/:id", updateStatus);

module.exports = router;