
const Theme = require("../models/Theme");

// Get Global Theme
const getGlobalTheme = async (req, res) => {
    try {
        let theme = await Theme.findOne({ key: "global" });

        if (!theme) {
            theme = await Theme.create({
                key: "global",
                mode: "light"
            });
        }

        res.status(200).json({
            success: true,
            theme
        });

    } catch (error) {
        console.error("Get theme error:", error);

        res.status(500).json({
            success: false,
            message: "Unable to fetch website theme."
        });
    }
};


// Update Global Theme (Admin Only)
const updateGlobalTheme = async (req, res) => {
    try {
        const { mode } = req.body;

        if (!["light", "dark"].includes(mode)) {
            return res.status(400).json({
                success: false,
                message: "Invalid theme mode."
            });
        }

        const theme = await Theme.findOneAndUpdate(
            { key: "global" },
            {
                $set: {
                    mode,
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
            message: "Website theme updated successfully.",
            theme
        });

    } catch (error) {
        console.error("Update theme error:", error);

        res.status(500).json({
            success: false,
            message: "Unable to update website theme."
        });
    }
};


module.exports = {
    getGlobalTheme,
    updateGlobalTheme
};
