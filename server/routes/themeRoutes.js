
const express = require("express");
const router = express.Router();

const {
    getGlobalTheme,
    updateGlobalTheme
} = require("../controllers/themeController");

const {
    protect,
    adminOnly
} = require("../middleware/authMiddleware");

// Anyone can read the current theme
router.get("/", getGlobalTheme);

// Only Admin can change the theme
router.put("/", protect, adminOnly, updateGlobalTheme);

module.exports = router;
