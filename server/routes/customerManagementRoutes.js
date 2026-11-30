
const express = require("express");
const router = express.Router();

const {
    getAllCustomers,
    deleteCustomer
} = require("../controllers/customerManagementController");

const {
    protect,
    adminOnly
} = require("../middleware/authMiddleware");

// Protect all customer management routes
router.use(protect, adminOnly);

// Get all registered customers
router.get("/", getAllCustomers);

// Permanently delete customer
router.delete("/:id", deleteCustomer);

module.exports = router;
