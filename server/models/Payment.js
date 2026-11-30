
const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema(
    {
        customer: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        monthlyBill: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "MonthlyBill",
            required: true
        },

        amount: {
            type: Number,
            required: true,
            min: 0.01
        },

        paymentDate: {
            type: Date,
            default: Date.now
        },

        paymentMethod: {
            type: String,
            enum: [
                "Cash",
                "UPI",
                "Bank Transfer",
                "Other"
            ],
            default: "Cash"
        },

        transactionId: {
            type: String,
            trim: true,
            default: ""
        },

        note: {
            type: String,
            trim: true,
            default: ""
        },

        receivedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        }
    },
    {
        timestamps: true
    }
);

const Payment = mongoose.model("Payment", paymentSchema);

module.exports = Payment;
