const MilkRecord = require("../models/MilkRecord");
const MonthlyBill = require("../models/MonthlyBill");
const User = require("../models/User");

// =====================================
// GENERATE MONTHLY BILL
// =====================================

const generateMonthlyBill = async (req, res) => {
    try {
        const { customer, month, year } = req.body;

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

        const startDate = new Date(
            Date.UTC(selectedYear, selectedMonth - 1, 1)
        );

        const endDate = new Date(
            Date.UTC(selectedYear, selectedMonth, 1)
        );

        const records = await MilkRecord.find({
            customer,
            date: {
                $gte: startDate,
                $lt: endDate
            }
        });

        if (!records.length) {
            return res.status(404).json({
                success: false,
                message: "No milk records found for this month"
            });
        }

        const incompleteRecords = records.filter(record =>
            record.morningStatus === "No Entry" ||
            record.eveningStatus === "No Entry"
        );

        if (incompleteRecords.length > 0) {
            return res.status(400).json({
                success: false,
                message: "Some daily milk entries are incomplete.",
                incompleteDays: incompleteRecords.length
            });
        }

        let totalMorningMilk = 0;
        let totalEveningMilk = 0;
        let totalMorningAmount = 0;
        let totalEveningAmount = 0;

        records.forEach(record => {
            if (record.morningStatus === "Taken") {
                totalMorningMilk += Number(record.morningQty || 0);
                totalMorningAmount += Number(record.morningAmount || 0);
            }

            if (record.eveningStatus === "Taken") {
                totalEveningMilk += Number(record.eveningQty || 0);
                totalEveningAmount += Number(record.eveningAmount || 0);
            }
        });

        const totalMilk =
            totalMorningMilk + totalEveningMilk;

        const totalAmount =
            totalMorningAmount + totalEveningAmount;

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

        return res.status(201).json({
            success: true,
            message: "Monthly bill generated successfully",
            bill
        });

    } catch (error) {
        console.error("Generate Monthly Bill Error:", error);

        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Monthly bill already exists"
            });
        }

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// =====================================
// GET MONTHLY DAILY RECORDS
// =====================================

const getMonthlyBills = async (req, res) => {
    try {
        const { month, year, customer } = req.query;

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
                message: "Valid month and year are required"
            });
        }

        const startDate = new Date(
            Date.UTC(selectedYear, selectedMonth - 1, 1)
        );

        const endDate = new Date(
            Date.UTC(selectedYear, selectedMonth, 1)
        );

        // =====================================
        // BUILD RECORD FILTER
        // =====================================

        const recordFilter = {
            date: {
                $gte: startDate,
                $lt: endDate
            }
        };

        // If customer ID is provided, fetch only that customer's records
        if (customer) {
            const customerExists = await User.findOne({
                _id: customer,
                role: "customer"
            }).select("_id name");

            if (!customerExists) {
                return res.status(404).json({
                    success: false,
                    message: "Customer not found"
                });
            }

            recordFilter.customer = customer;
        }

        // =====================================
        // FETCH DAILY MILK RECORDS
        // =====================================

        const records = await MilkRecord.find(recordFilter)
            .populate("customer", "name email phone")
            .sort({ date: 1 });

        // =====================================
        // FETCH MONTHLY BILL INFORMATION
        // =====================================

        const billFilter = {
            month: selectedMonth,
            year: selectedYear
        };

        if (customer) {
            billFilter.customer = customer;
        }

        const monthlyBills = await MonthlyBill.find(billFilter);

        const billMap = new Map();

        monthlyBills.forEach(bill => {
            billMap.set(
                bill.customer.toString(),
                bill
            );
        });

        // =====================================
        // FORMAT DAILY RECORDS
        // =====================================

        const dailyRecords = records
            .filter(record => record.customer)
            .map(record => {
                const customerId = record.customer._id.toString();

                const morningQty =
                    record.morningStatus === "Taken"
                        ? Number(record.morningQty || 0)
                        : 0;

                const eveningQty =
                    record.eveningStatus === "Taken"
                        ? Number(record.eveningQty || 0)
                        : 0;

                const morningAmount =
                    record.morningStatus === "Taken"
                        ? Number(record.morningAmount || 0)
                        : 0;

                const eveningAmount =
                    record.eveningStatus === "Taken"
                        ? Number(record.eveningAmount || 0)
                        : 0;

                const totalMilk =
                    morningQty + eveningQty;

                const totalAmount =
                    morningAmount + eveningAmount;

                const monthlyBill = billMap.get(customerId);

                return {
                    _id: record._id,

                    customerId,
                    customerName: record.customer.name,

                    date: record.date,

                    morningStatus: record.morningStatus,
                    morningQty,
                    morningAmount,

                    eveningStatus: record.eveningStatus,
                    eveningQty,
                    eveningAmount,

                    totalMilk,
                    totalAmount,

                    paymentStatus:
                        monthlyBill?.paymentStatus || "Pending"
                };
            });

        // =====================================
        // MONTHLY SUMMARY
        // =====================================

        const totalCustomers = new Set(
            dailyRecords.map(record => record.customerId)
        ).size;

        const totalMilk = dailyRecords.reduce(
            (sum, record) => sum + record.totalMilk,
            0
        );

        const totalCollection = dailyRecords.reduce(
            (sum, record) => sum + record.totalAmount,
            0
        );

        const paidAmount = monthlyBills.reduce(
            (sum, bill) => sum + Number(bill.paidAmount || 0),
            0
        );

        const pendingAmount = monthlyBills.reduce(
            (sum, bill) => {
                const remaining = Math.max(
                    0,
                    Number(bill.totalAmount || 0) -
                    Number(bill.paidAmount || 0)
                );

                return sum + remaining;
            },
            0
        );

        // =====================================
        // RESPONSE
        // =====================================

        return res.status(200).json({
            success: true,

            records: dailyRecords,

            // Backward compatibility
            bills: dailyRecords,

            summary: {
                totalCustomers,
                totalMilk,
                totalCollection,
                paidAmount,
                pendingAmount
            }
        });

    } catch (error) {
        console.error("Get Monthly Bills Error:", error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// =====================================
// EXPORT
// =====================================

module.exports = {
    generateMonthlyBill,
    getMonthlyBills
};