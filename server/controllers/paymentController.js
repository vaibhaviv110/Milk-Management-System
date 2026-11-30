
const Payment = require("../models/Payment");
const MonthlyBill = require("../models/MonthlyBill");
const User = require("../models/User");

// Add Customer Payment
const addPayment = async (req, res) => {
    try {
        const {
            customer,
            monthlyBill,
            amount,
            paymentMethod,
            paymentDate,
            transactionId,
            note
        } = req.body;

        // Required fields validation
        if (!customer || !monthlyBill || amount === undefined || amount === "") {
            return res.status(400).json({
                success: false,
                message: "Customer, monthly bill and amount are required"
            });
        }

        const paymentAmount = Number(amount);

        if (!Number.isFinite(paymentAmount) || paymentAmount <= 0) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid payment amount"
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

        // Find customer's monthly bill
        const bill = await MonthlyBill.findOne({
            _id: monthlyBill,
            customer
        });

        if (!bill) {
            return res.status(404).json({
                success: false,
                message: "Monthly bill not found for this customer"
            });
        }

        // Calculate remaining due amount
        const dueAmount = Math.max(
            0,
            bill.totalAmount - bill.paidAmount
        );

        if (paymentAmount > dueAmount) {
            return res.status(400).json({
                success: false,
                message: `Maximum payable amount is ₹${dueAmount}`
            });
        }

        // Validate payment method
        const validMethods = [
            "Cash",
            "UPI",
            "Bank Transfer",
            "Other"
        ];

        const method = paymentMethod || "Cash";

        if (!validMethods.includes(method)) {
            return res.status(400).json({
                success: false,
                message: "Invalid payment method"
            });
        }

        // Validate payment date
        const date = paymentDate
            ? new Date(paymentDate)
            : new Date();

        if (Number.isNaN(date.getTime())) {
            return res.status(400).json({
                success: false,
                message: "Invalid payment date"
            });
        }

        // Save Payment
        const payment = await Payment.create({
            customer,
            monthlyBill: bill._id,
            amount: paymentAmount,
            paymentMethod: method,
            paymentDate: date,
            transactionId,
            note,
            receivedBy: req.user._id
        });

        // Update Monthly Bill
        bill.paidAmount += paymentAmount;

        if (bill.paidAmount >= bill.totalAmount) {
            bill.paymentStatus = "Paid";
        } else if (bill.paidAmount > 0) {
            bill.paymentStatus = "Partial";
        } else {
            bill.paymentStatus = "Pending";
        }

        await bill.save();

        res.status(201).json({
            success: true,
            message: "Payment added successfully",
            payment,
            bill
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Get All Payments
const getPayments = async (req, res) => {
    try {
        const payments = await Payment.find()
            .populate("customer", "name email phone")
            .populate("monthlyBill", "month year totalAmount paidAmount paymentStatus")
            .populate("receivedBy", "name")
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


module.exports = {
    addPayment,
    getPayments
};
