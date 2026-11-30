
const MilkRecord = require("../models/MilkRecord");
const MonthlyBill = require("../models/MonthlyBill");
const Payment = require("../models/Payment");
const User = require("../models/User");

// Get Logged-in Customer's Milk Records (Date Wise)
const getMyMilkRecords = async (req, res) => {
    try {
        const records = await MilkRecord.find({
            customer: req.user._id
        }).sort({ date: 1 });

        res.status(200).json({
            success: true,
            records
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Generate / Update Monthly Bills from Existing Milk Records
const generateCustomerMonthlyBills = async (customerId) => {

    const records = await MilkRecord.find({
        customer: customerId
    });

    const monthlyData = {};

    records.forEach((record) => {
        const recordDate = new Date(record.date);

        if (Number.isNaN(recordDate.getTime())) return;

        const month = recordDate.getUTCMonth() + 1;
        const year = recordDate.getUTCFullYear();

        const key = `${year}-${month}`;

        if (!monthlyData[key]) {
            monthlyData[key] = {
                month,
                year,
                totalMorningMilk: 0,
                totalEveningMilk: 0,
                totalMorningAmount: 0,
                totalEveningAmount: 0
            };
        }

        if (record.morningStatus === "Taken") {
            monthlyData[key].totalMorningMilk +=
                Number(record.morningQty || 0);

            monthlyData[key].totalMorningAmount +=
                Number(record.morningAmount || 0);
        }

        if (record.eveningStatus === "Taken") {
            monthlyData[key].totalEveningMilk +=
                Number(record.eveningQty || 0);

            monthlyData[key].totalEveningAmount +=
                Number(record.eveningAmount || 0);
        }
    });

    // Create or update each month's bill
    for (const data of Object.values(monthlyData)) {

        const totalMilk =
            data.totalMorningMilk + data.totalEveningMilk;

        const totalAmount =
            data.totalMorningAmount + data.totalEveningAmount;

        const existingBill = await MonthlyBill.findOne({
            customer: customerId,
            month: data.month,
            year: data.year
        });

        const paidAmount = Number(
            existingBill?.paidAmount || 0
        );

        let paymentStatus = "Pending";

        if (paidAmount >= totalAmount && totalAmount > 0) {
            paymentStatus = "Paid";
        } else if (paidAmount > 0) {
            paymentStatus = "Partial";
        }

        await MonthlyBill.findOneAndUpdate(
            {
                customer: customerId,
                month: data.month,
                year: data.year
            },
            {
                $set: {
                    totalMorningMilk: data.totalMorningMilk,
                    totalEveningMilk: data.totalEveningMilk,
                    totalMilk,
                    totalMorningAmount: data.totalMorningAmount,
                    totalEveningAmount: data.totalEveningAmount,
                    totalAmount,
                    paidAmount,
                    paymentStatus
                },
                $setOnInsert: {
                    customer: customerId,
                    month: data.month,
                    year: data.year
                }
            },
            {
                new: true,
                upsert: true,
                runValidators: true,
                setDefaultsOnInsert: true
            }
        );
    }
};


// Get Logged-in Customer's Monthly Bills + Database Summary
const getMyMonthlyBills = async (req, res) => {
    try {

        // Generate monthly bills from daily records
        await generateCustomerMonthlyBills(req.user._id);

        // Fetch monthly bills from MongoDB
        const bills = await MonthlyBill.find({
            customer: req.user._id
        }).sort({
            year: -1,
            month: -1
        });

        // Calculate summary from database bills
        const totalBills = bills.length;

        const totalBillAmount = bills.reduce(
            (total, bill) =>
                total + Number(bill.totalAmount || 0),
            0
        );

        const totalPaid = bills.reduce(
            (total, bill) =>
                total + Number(bill.paidAmount || 0),
            0
        );

        const remainingAmount = Math.max(
            totalBillAmount - totalPaid,
            0
        );

        res.status(200).json({
            success: true,
            bills,
            summary: {
                totalBills,
                totalBillAmount,
                totalPaid,
                remainingAmount
            }
        });

    } catch (error) {
        console.error("Monthly Bills Error:", error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Get Logged-in Customer's Payment History
const getMyPayments = async (req, res) => {
    try {
        const payments = await Payment.find({
            customer: req.user._id
        })
            .populate(
                "monthlyBill",
                "month year totalAmount paidAmount paymentStatus"
            )
            .sort({ paymentDate: -1 });

        res.status(200).json({
            success: true,
            payments
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Get Logged-in Customer's Profile
const getMyProfile = async (req, res) => {
    try {
        const profile = await User.findById(req.user._id)
            .select("-password");

        if (!profile) {
            return res.status(404).json({
                success: false,
                message: "Customer profile not found"
            });
        }

        res.status(200).json({
            success: true,
            profile
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    getMyMilkRecords,
    getMyMonthlyBills,
    getMyPayments,
    getMyProfile
};
