
const express = require("express");
const cors = require("cors");
require("dotenv").config();

// =====================================
// IMPORT ROUTES & CONFIG
// =====================================

const authRoutes = require("./routes/authRoutes");
const connectDB = require("./config/db");
const adminRoutes = require("./routes/adminRoutes");
const milkRoutes = require("./routes/milkRoutes");
const milkRateRoutes = require("./routes/milkRateRoutes");
const monthlyBillRoutes = require("./routes/monthlyBillRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const clientRoutes = require("./routes/clientRoutes");
const customerManagementRoutes = require("./routes/customerManagementRoutes");

// NEW: Theme Routes
const themeRoutes = require("./routes/themeRoutes");

const app = express();

// =====================================
// MIDDLEWARE
// =====================================

app.use(cors());
app.use(express.json());

// =====================================
// DATABASE CONNECTION
// =====================================

let dbPromise;

app.use(async (req, res, next) => {
    try {
        if (!dbPromise) {
            dbPromise = connectDB().catch((error) => {
                dbPromise = null;
                throw error;
            });
        }

        await dbPromise;
        next();

    } catch (error) {
        console.error("Database connection failed:", error.message);

        res.status(500).json({
            success: false,
            message: "Database connection failed"
        });
    }
});

// =====================================
// API ROUTES
// =====================================

// Authentication
app.use("/api/auth", authRoutes);

// Theme Routes
app.use("/api/theme", themeRoutes);

// Admin Customer Management
app.use("/api/admin/customers", customerManagementRoutes);

// Admin Monthly Bills
app.use("/api/admin/monthly-bills", monthlyBillRoutes);

// Other Admin Routes
app.use("/api/admin", adminRoutes);

// Milk Records
app.use("/api/milk", milkRoutes);

// Milk Rates
app.use("/api/milk-rates", milkRateRoutes);

// Customer Monthly Bills
app.use("/api/monthly-bills", monthlyBillRoutes);

// Payments
app.use("/api/payments", paymentRoutes);

// Client Routes
app.use("/api/client", clientRoutes);

// =====================================
// HOME API
// =====================================

app.get("/", (req, res) => {
    res.send("Welcome to MilkCare Backend Server!");
});

// =====================================
// TEST API
// =====================================

app.get("/api/test", (req, res) => {
    res.json({
        success: true,
        message: "MilkCare Backend API is working!"
    });
});

// =====================================
// 404 HANDLER
// =====================================

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: `API route not found: ${req.method} ${req.originalUrl}`
    });
});

// =====================================
// LOCAL DEVELOPMENT
// =====================================

if (require.main === module) {
    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
        console.log(`MilkCare Server running on port ${PORT}`);
    });
}

// =====================================
// EXPORT APP
// =====================================

module.exports = app;
