
const mongoose = require("mongoose");

const monthlyBillSchema = new mongoose.Schema(
    {
        customer: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        month: {
            type: Number,
            required: true,
            min: 1,
            max: 12
        },

        year: {
            type: Number,
            required: true
        },

        totalMorningMilk: {
            type: Number,
            default: 0
        },

        totalEveningMilk: {
            type: Number,
            default: 0
        },

        totalMilk: {
            type: Number,
            default: 0
        },

        totalMorningAmount: {
            type: Number,
            default: 0
        },

        totalEveningAmount: {
            type: Number,
            default: 0
        },

        totalAmount: {
            type: Number,
            default: 0
        },

        paymentStatus: {
            type: String,
            enum: ["Pending", "Paid", "Partial"],
            default: "Pending"
        },

        paidAmount: {
            type: Number,
            default: 0,
            min: 0
        },

        generatedAt: {
            type: Date,
            default: Date.now
        }
    },
    {
        timestamps: true
    }
);

// One bill per customer per month
monthlyBillSchema.index(
    { customer: 1, month: 1, year: 1 },
    { unique: true }
);

const MonthlyBill = mongoose.model(
    "MonthlyBill",
    monthlyBillSchema
);

module.exports = MonthlyBill;
