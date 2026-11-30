
const express = require("express");
const router = express.Router();

const {
    getMyMilkRecords,
    getMyMonthlyBills,
    getMyPayments,
    getMyProfile
} = require("../controllers/clientController");

const { protect } = require("../middleware/authMiddleware");

// Customer Authentication
router.use(protect);

// My Daily Milk Records
router.get("/milk-records", getMyMilkRecords);

// My Monthly Bills
router.get("/monthly-bills", getMyMonthlyBills);

// My Payment History
router.get("/payments", getMyPayments);

// My Profile
router.get("/profile", getMyProfile);

module.exports = router;

