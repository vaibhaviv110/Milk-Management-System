
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },

        phone: {
            type: String,
            required: true
        },

        address: {
            type: String,
            required: true
        },

        password: {
            type: String,
            required: true
        },

        // Customer ni daily milk quantity
        dailyMilkQuantity: {
            type: Number,
            required: true,
            default: 1
        },

        // Milk delivery preference
        deliveryTime: {
            type: String,
            enum: ["Morning", "Evening", "Both"],
            required: true,
            default: "Morning"
        },

        role: {
            type: String,
            enum: ["customer", "admin"],
            default: "customer"
        },

        status: {
            type: String,
            enum: ["pending", "approved", "rejected"],
            default: "pending"
        }
    },
    {
        timestamps: true
    }
);

const User = mongoose.model("User", userSchema);

module.exports = User;
