
const express = require("express");
const router = express.Router();

const {
    getMilkRates,
    updateMilkRates
} = require("../controllers/milkRateController");

const {
    protect,
    adminOnly
} = require("../middleware/authMiddleware");

// Admin Authentication
router.use(protect, adminOnly);

// Get Current Milk Rates
router.get("/", getMilkRates);

// Update Milk Rates
router.put("/update", updateMilkRates);

module.exports = router;
