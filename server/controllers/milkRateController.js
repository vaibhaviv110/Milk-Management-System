
const MilkRate = require("../models/MilkRate");

// Get Current Milk Rates
const getMilkRates = async (req, res) => {
    try {
        let rates = await MilkRate.findOne({ rateType: "default" });

        // Create default rates if not available
        if (!rates) {
            rates = await MilkRate.create({
                rateType: "default",
                morningRate: 60,
                eveningRate: 65,
                updatedBy: req.user._id
            });
        }

        res.status(200).json({
            success: true,
            rates
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Update Milk Rates (Admin Only)
const updateMilkRates = async (req, res) => {
    try {
        const { morningRate, eveningRate } = req.body;

        if (
            morningRate === undefined ||
            eveningRate === undefined ||
            morningRate === "" ||
            eveningRate === ""
        ) {
            return res.status(400).json({
                success: false,
                message: "Both morning and evening rates are required"
            });
        }

        const morning = Number(morningRate);
        const evening = Number(eveningRate);

        if (
            !Number.isFinite(morning) ||
            !Number.isFinite(evening) ||
            morning < 0 ||
            evening < 0
        ) {
            return res.status(400).json({
                success: false,
                message: "Please enter valid non-negative rates"
            });
        }

        const rates = await MilkRate.findOneAndUpdate(
            { rateType: "default" },
            {
                $set: {
                    morningRate: morning,
                    eveningRate: evening,
                    updatedBy: req.user._id
                }
            },
            {
                new: true,
                upsert: true,
                runValidators: true,
                setDefaultsOnInsert: true
            }
        );

        res.status(200).json({
            success: true,
            message: "Milk rates updated successfully",
            rates
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    getMilkRates,
    updateMilkRates
};
