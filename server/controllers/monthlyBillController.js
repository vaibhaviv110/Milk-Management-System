
const MilkRecord = require("../models/MilkRecord");
const MonthlyBill = require("../models/MonthlyBill");
const User = require("../models/User");

// Generate Monthly Bill
const generateMonthlyBill = async (req, res) => {
    try {
        const { customer, month, year } = req.body;

        // Validate required fields
        if (!customer || month === undefined || year === undefined) {
            return res.status(400).json({
                success: false,
                message: "Customer, month and year are required"
            });
        }

        const selectedMonth = Number(month);
        const selectedYear = Number(year);

        if (
            !Number.isInteger(selectedMonth) ||
            selectedMonth < 1 ||
            selectedMonth > 12 ||
            !Number.isInteger(selectedYear) ||
            selectedYear < 2000 ||
            selectedYear > 2100
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid month or year"
            });
        }

        // Check approved customer
        const customerExists = await User.findOne({
            _id: customer,
            role: "customer",
            status: "approved"
        });

        if (!customerExists) {
            return res.status(404).json({
                success: false,
                message: "Approved customer not found"
            });
        }

        // Get selected month's date range
        const startDate = new Date(
            Date.UTC(selectedYear, selectedMonth - 1, 1)
        );

        const endDate = new Date(
            Date.UTC(selectedYear, selectedMonth, 1)
        );

        // Get daily records from MongoDB
        const records = await MilkRecord.find({
            customer,
            date: {
                $gte: startDate,
                $lt: endDate
            }
        });

        if (records.length === 0) {
            return res.status(404).json({
                success: false,
                message: "No milk records found for this month"
            });
        }

        // Check incomplete entries
        const incompleteRecords = records.filter(record =>
            record.morningStatus === "No Entry" ||
            record.eveningStatus === "No Entry"
        );

        if (incompleteRecords.length > 0) {
            return res.status(400).json({
                success: false,
                message: "Some daily milk entries are incomplete. Please complete them before generating the bill.",
                incompleteDays: incompleteRecords.length
            });
        }

        // Calculate Monthly Totals
        let totalMorningMilk = 0;
        let totalEveningMilk = 0;
        let totalMorningAmount = 0;
        let totalEveningAmount = 0;

        records.forEach(record => {
            if (record.morningStatus === "Taken") {
                totalMorningMilk += record.morningQty;
                totalMorningAmount += record.morningAmount;
            }

            if (record.eveningStatus === "Taken") {
                totalEveningMilk += record.eveningQty;
                totalEveningAmount += record.eveningAmount;
            }
        });

        const totalMilk =
            totalMorningMilk + totalEveningMilk;

        const totalAmount =
            totalMorningAmount + totalEveningAmount;

        // Check existing bill
        const existingBill = await MonthlyBill.findOne({
            customer,
            month: selectedMonth,
            year: selectedYear
        });

        if (existingBill) {
            return res.status(409).json({
                success: false,
                message: "Monthly bill already generated for this customer"
            });
        }

        // Save Monthly Bill
        const bill = await MonthlyBill.create({
            customer,
            month: selectedMonth,
            year: selectedYear,
            totalMorningMilk,
            totalEveningMilk,
            totalMilk,
            totalMorningAmount,
            totalEveningAmount,
            totalAmount,
            paidAmount: 0,
            paymentStatus: "Pending"
        });

        res.status(201).json({
            success: true,
            message: "Monthly bill generated successfully",
            bill
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Monthly bill already exists"
            });
        }

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Get All Monthly Bills
const getMonthlyBills = async (req, res) => {
    try {
        const bills = await MonthlyBill.find()
            .populate("customer", "name email phone")
            .sort({ year: -1, month: -1 });

        res.status(200).json({
            success: true,
            bills
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    generateMonthlyBill,
    getMonthlyBills
};
