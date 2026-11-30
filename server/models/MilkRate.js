
const mongoose = require("mongoose");

const milkRateSchema = new mongoose.Schema(
    {
        rateType: {
            type: String,
            default: "default",
            unique: true
        },

        morningRate: {
            type: Number,
            required: true,
            min: 0,
            default: 80
        },

        eveningRate: {
            type: Number,
            required: true,
            min: 0,
            default: 80
        },

        updatedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
        }
    },
    {
        timestamps: true
    }
);

const MilkRate = mongoose.model("MilkRate", milkRateSchema);

module.exports = MilkRate;
