
const express = require("express");
const router = express.Router();

const {
    createMilkEntry,
    getMilkEntries
} = require("../controllers/milkController");

const {
    protect,
    adminOnly
} = require("../middleware/authMiddleware");

router.use(protect, adminOnly);

router.post("/", createMilkEntry);

router.get("/", getMilkEntries);

module.exports = router;
