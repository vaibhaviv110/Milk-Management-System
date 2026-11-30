
const express = require("express");
const router = express.Router();

const {
    adminLogin,
    getCustomers,
    approveCustomer,
    rejectCustomer,
    getAdminDashboard,
    getAdminMonthlyBills
} = require("../controllers/adminController");

const {
    protect,
    adminOnly
} = require("../middleware/authMiddleware");

// Admin Login
router.post("/login", adminLogin);

// Protected Admin Routes
router.use(protect, adminOnly);

// Admin Dashboard
router.get("/dashboard", getAdminDashboard);

// Admin Monthly Bills
router.get("/monthly-bills", getAdminMonthlyBills);

// Get All Customers
router.get("/customers", getCustomers);

// Approve Customer
router.put("/customers/:id/approve", approveCustomer);

// Reject Customer
router.put("/customers/:id/reject", rejectCustomer);

module.exports = router;
