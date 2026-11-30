
const mongoose = require("mongoose");

const milkRecordSchema = new mongoose.Schema(
    {
        customer: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        date: {
            type: Date,
            required: true
        },

        morningStatus: {
            type: String,
            enum: ["Taken", "Not Taken", "No Entry"],
            default: "No Entry"
        },

        morningQty: {
            type: Number,
            default: 0,
            min: 0
        },

        morningRate: {
            type: Number,
            default: 0,
            min: 0
        },

        morningAmount: {
            type: Number,
            default: 0,
            min: 0
        },

        eveningStatus: {
            type: String,
            enum: ["Taken", "Not Taken", "No Entry"],
            default: "No Entry"
        },

        eveningQty: {
            type: Number,
            default: 0,
            min: 0
        },

        eveningRate: {
            type: Number,
            default: 0,
            min: 0
        },

        eveningAmount: {
            type: Number,
            default: 0,
            min: 0
        },

        totalMilk: {
            type: Number,
            default: 0
        },

        totalAmount: {
            type: Number,
            default: 0
        },

        enteredBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        }
    },
    {
        timestamps: true
    }
);

// One record per customer per day
milkRecordSchema.index(
    { customer: 1, date: 1 },
    { unique: true }
);

const MilkRecord = mongoose.model("MilkRecord", milkRecordSchema);

module.exports = MilkRecord;
