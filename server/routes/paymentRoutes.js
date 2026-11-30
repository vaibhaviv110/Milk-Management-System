
const express = require("express");
const router = express.Router();

const {
    addPayment,
    getPayments
} = require("../controllers/paymentController");

const {
    protect,
    adminOnly
} = require("../middleware/authMiddleware");

// Admin Authentication
router.use(protect, adminOnly);

// Add Payment
router.post("/", addPayment);

// Get All Payments
router.get("/", getPayments);

module.exports = router;
