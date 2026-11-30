
const User = require("../models/User");
const MilkRecord = require("../models/MilkRecord");
const MonthlyBill = require("../models/MonthlyBill");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Create Admin Account
const createAdmin = async (req, res) => {
    try {
        const { name, email, phone, address, password } = req.body;

        if (!name || !email || !phone || !address || !password) {
            return res.status(400).json({
                success: false,
                message: "Please fill all fields"
            });
        }

        const existingAdmin = await User.findOne({ role: "admin" });

        if (existingAdmin) {
            return res.status(403).json({
                success: false,
                message: "Admin account already exists"
            });
        }

        const existingUser = await User.findOne({
            email: email.toLowerCase()
        });

        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "Email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const admin = await User.create({
            name,
            email: email.toLowerCase(),
            phone,
            address,
            password: hashedPassword,
            role: "admin",
            status: "approved"
        });

        res.status(201).json({
            success: true,
            message: "Admin account created successfully",
            admin: {
                id: admin._id,
                name: admin.name,
                email: admin.email,
                role: admin.role
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Admin Login
const adminLogin = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please enter email and password"
            });
        }

        const admin = await User.findOne({
            email: email.toLowerCase(),
            role: "admin"
        });

        if (!admin) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const isMatch = await bcrypt.compare(password, admin.password);

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            {
                id: admin._id,
                role: admin.role
            },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        res.status(200).json({
            success: true,
            message: "Admin login successful",
            token,
            admin: {
                id: admin._id,
                name: admin.name,
                email: admin.email,
                role: admin.role
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Get all customers
const getCustomers = async (req, res) => {
    try {
        const customers = await User.find({ role: "customer" })
            .select("-password")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            customers
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Approve customer
const approveCustomer = async (req, res) => {
    try {
        const customer = await User.findOneAndUpdate(
            { _id: req.params.id, role: "customer" },
            { status: "approved" },
            { new: true, runValidators: true }
        ).select("-password");

        if (!customer) {
            return res.status(404).json({
                success: false,
                message: "Customer not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Customer approved successfully",
            customer
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Reject customer
const rejectCustomer = async (req, res) => {
    try {
        const customer = await User.findOneAndUpdate(
            { _id: req.params.id, role: "customer" },
            { status: "rejected" },
            { new: true, runValidators: true }
        ).select("-password");

        if (!customer) {
            return res.status(404).json({
                success: false,
                message: "Customer not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Customer rejected successfully",
            customer
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// ==================================
// ADMIN DASHBOARD DATA
// ==================================

const getAdminDashboard = async (req, res) => {
    try {
        const today = new Date();

        const startOfDay = new Date(today);
        startOfDay.setHours(0, 0, 0, 0);

        const endOfDay = new Date(today);
        endOfDay.setHours(24, 0, 0, 0);

        // Customer counts
        const totalCustomers = await User.countDocuments({
            role: "customer"
        });

        const approvedCustomers = await User.countDocuments({
            role: "customer",
            status: "approved"
        });

        const pendingCustomers = await User.countDocuments({
            role: "customer",
            status: "pending"
        });

        // Today's milk records
        const todayRecords = await MilkRecord.find({
            date: {
                $gte: startOfDay,
                $lt: endOfDay
            }
        }).populate("customer", "name");

        const todayMilk = todayRecords.reduce(
            (total, record) => total + Number(record.totalMilk || 0),
            0
        );

        const todayCollection = todayRecords.reduce(
            (total, record) => total + Number(record.totalAmount || 0),
            0
        );

        // Monthly bills
        const bills = await MonthlyBill.find();

        const totalBills = bills.length;

        const totalBillAmount = bills.reduce(
            (total, bill) => total + Number(bill.totalAmount || 0),
            0
        );

        const totalPaidAmount = bills.reduce(
            (total, bill) => total + Number(bill.paidAmount || 0),
            0
        );

        const pendingAmount = Math.max(
            0,
            totalBillAmount - totalPaidAmount
        );

        // Recent milk entries
        const recentEntries = await MilkRecord.find()
            .populate("customer", "name")
            .sort({
                date: -1,
                createdAt: -1
            })
            .limit(5);

        res.status(200).json({
            success: true,

            dashboard: {
                totalCustomers,
                approvedCustomers,
                pendingCustomers,

                todayEntries: todayRecords.length,
                todayMilk,
                todayCollection,

                totalBills,
                totalBillAmount,
                totalPaidAmount,
                pendingAmount,

                recentEntries
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// ==================================
// ADMIN MONTHLY BILLS
// ==================================

const getAdminMonthlyBills = async (req, res) => {
    try {
        const month = Number(req.query.month);
        const year = Number(req.query.year);

        if (
            !Number.isInteger(month) ||
            month < 1 ||
            month > 12 ||
            !Number.isInteger(year) ||
            year < 2000 ||
            year > 2100
        ) {
            return res.status(400).json({
                success: false,
                message: "Valid month and year are required"
            });
        }

        // Selected month date range
        const startDate = new Date(Date.UTC(year, month - 1, 1));
        const endDate = new Date(Date.UTC(year, month, 1));

        // Get all milk records for selected month
        const records = await MilkRecord.find({
            date: {
                $gte: startDate,
                $lt: endDate
            }
        }).populate("customer", "name email phone");

        // Group records customer-wise
        const customerBills = new Map();

        records.forEach((record) => {
            if (!record.customer) return;

            const customerId = record.customer._id.toString();

            if (!customerBills.has(customerId)) {
                customerBills.set(customerId, {
                    customer: record.customer,
                    morningMilk: 0,
                    eveningMilk: 0,
                    totalMilk: 0,
                    morningAmount: 0,
                    eveningAmount: 0,
                    totalAmount: 0
                });
            }

            const bill = customerBills.get(customerId);

            if (record.morningStatus === "Taken") {
                bill.morningMilk += Number(record.morningQty || 0);
                bill.morningAmount += Number(record.morningAmount || 0);
            }

            if (record.eveningStatus === "Taken") {
                bill.eveningMilk += Number(record.eveningQty || 0);
                bill.eveningAmount += Number(record.eveningAmount || 0);
            }

            bill.totalMilk =
                bill.morningMilk + bill.eveningMilk;

            bill.totalAmount =
                bill.morningAmount + bill.eveningAmount;
        });

        const bills = [];

        // Save/update each customer's monthly bill
        for (const [customerId, data] of customerBills) {
            const existingBill = await MonthlyBill.findOne({
                customer: customerId,
                month,
                year
            });

            // Preserve already paid amount
            const paidAmount = Number(existingBill?.paidAmount || 0);

            let paymentStatus = "Pending";

            if (data.totalAmount > 0 && paidAmount >= data.totalAmount) {
                paymentStatus = "Paid";
            } else if (paidAmount > 0) {
                paymentStatus = "Partial";
            }

            const monthlyBill = await MonthlyBill.findOneAndUpdate(
                {
                    customer: customerId,
                    month,
                    year
                },
                {
                    $set: {
                        totalMorningMilk: data.morningMilk,
                        totalEveningMilk: data.eveningMilk,
                        totalMilk: data.totalMilk,
                        totalMorningAmount: data.morningAmount,
                        totalEveningAmount: data.eveningAmount,
                        totalAmount: data.totalAmount,
                        paidAmount,
                        paymentStatus
                    }
                },
                {
                    new: true,
                    upsert: true,
                    setDefaultsOnInsert: true,
                    runValidators: true
                }
            );

            bills.push({
                _id: monthlyBill._id,
                customer: data.customer,
                customerName: data.customer.name,

                morningMilk: data.morningMilk,
                eveningMilk: data.eveningMilk,
                totalMilk: data.totalMilk,

                totalAmount: data.totalAmount,
                paidAmount,
                pendingAmount: Math.max(
                    0,
                    data.totalAmount - paidAmount
                ),
                paymentStatus
            });
        }

        // Admin summary
        const summary = bills.reduce(
            (result, bill) => {
                result.totalCustomers += 1;
                result.totalMilk += bill.totalMilk;
                result.totalCollection += bill.totalAmount;
                result.paidAmount += bill.paidAmount;
                result.pendingAmount += bill.pendingAmount;

                return result;
            },
            {
                totalCustomers: 0,
                totalMilk: 0,
                totalCollection: 0,
                paidAmount: 0,
                pendingAmount: 0
            }
        );

        res.status(200).json({
            success: true,
            bills,
            summary
        });

    } catch (error) {
        console.error("Admin Monthly Bills Error:", error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// ==================================
// EXPORT ALL FUNCTIONS
// ==================================

module.exports = {
    createAdmin,
    adminLogin,
    getCustomers,
    approveCustomer,
    rejectCustomer,
    getAdminDashboard,
    getAdminMonthlyBills
};
