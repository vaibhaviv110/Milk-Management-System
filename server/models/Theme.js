
const mongoose = require("mongoose");

const themeSchema = new mongoose.Schema(
    {
        key: {
            type: String,
            default: "global",
            unique: true
        },

        mode: {
            type: String,
            enum: ["light", "dark"],
            default: "light"
        },

        updatedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            default: null
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Theme", themeSchema);
