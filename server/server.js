
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const connectDB = require("./config/db");
const adminRoutes = require("./routes/adminRoutes");
const milkRoutes = require("./routes/milkRoutes");
const milkRateRoutes = require("./routes/milkRateRoutes");
const monthlyBillRoutes = require("./routes/monthlyBillRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const clientRoutes = require("./routes/clientRoutes");
const customerManagementRoutes = require("./routes/customerManagementRoutes");
const themeRoutes = require("./routes/themeRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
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

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/admin/customers", customerManagementRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/milk", milkRoutes);
app.use("/api/milk-rates", milkRateRoutes);
app.use("/api/monthly-bills", monthlyBillRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/client", clientRoutes);
app.use("/api/theme", themeRoutes);

// Home API
app.get("/", (req, res) => {
    res.send("Welcome to MilkCare Backend Server!");
});

// Test API
app.get("/api/test", (req, res) => {
    res.json({
        success: true,
        message: "MilkCare Backend API is working!"
    });
});

// Local Development
if (require.main === module) {
    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
        console.log(`MilkCare Server running on port ${PORT}`);
    });
}

// Vercel Export
module.exports = app;
