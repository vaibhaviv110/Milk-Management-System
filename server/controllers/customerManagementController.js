
const mongoose = require("mongoose");

const User = require("../models/User");
const MilkRecord = require("../models/MilkRecord");
const MonthlyBill = require("../models/MonthlyBill");
const Payment = require("../models/Payment");

// GET ALL REGISTERED CUSTOMERS
const getAllCustomers = async (req, res) => {
    try {
        const customers = await User.find({ role: "customer" })
            .select("-password")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: customers.length,
            customers
        });

    } catch (error) {
        console.error("Get Customers Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch customers",
            error: error.message
        });
    }
};


// PERMANENTLY DELETE CUSTOMER
const deleteCustomer = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate customer ID
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid customer ID"
            });
        }

        // Find customer
        const customer = await User.findOne({
            _id: id,
            role: "customer"
        });

        if (!customer) {
            return res.status(404).json({
                success: false,
                message: "Customer not found"
            });
        }

        // Delete customer's payment history
        await Payment.deleteMany({
            customer: id
        });

        // Delete customer's monthly bills
        await MonthlyBill.deleteMany({
            customer: id
        });

        // Delete customer's daily milk records
        await MilkRecord.deleteMany({
            customer: id
        });

        // Finally delete customer account
        await User.findByIdAndDelete(id);

        return res.status(200).json({
            success: true,
            message: "Customer and related records deleted permanently"
        });

    } catch (error) {
        console.error("Delete Customer Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to delete customer",
            error: error.message
        });
    }
};


module.exports = {
    getAllCustomers,
    deleteCustomer
};
