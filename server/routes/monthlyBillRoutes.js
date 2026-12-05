
const express = require("express");
const router = express.Router();

const {
    generateMonthlyBill,
    getMonthlyBills
} = require("../controllers/monthlyBillController");

const {
    protect,
    adminOnly
} = require("../middleware/authMiddleware");

// Admin Authentication
router.use(protect, adminOnly);

// Generate Monthly Bill
router.post("/generate", generateMonthlyBill);

// Get Daily Milk Records by selected month and year
router.get("/", getMonthlyBills);

module.exports = router;
