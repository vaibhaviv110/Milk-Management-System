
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

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use("/api/auth", authRoutes);

// Customer Management Routes (Admin)
app.use("/api/admin/customers", customerManagementRoutes);

// Existing Admin Routes
app.use("/api/admin", adminRoutes);

app.use("/api/milk", milkRoutes);
app.use("/api/milk-rates", milkRateRoutes);
app.use("/api/monthly-bills", monthlyBillRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/client", clientRoutes);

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

// Server Port
const PORT = process.env.PORT || 5000;

// Start Server
const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`MilkCare Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();
