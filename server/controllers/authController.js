
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// ==============================
// CUSTOMER REGISTRATION
// ==============================

const registerUser = async (req, res) => {
    try {
        const {
            name,
            email,
            phone,
            address,
            password,
            dailyMilkQuantity,
            deliveryTime
        } = req.body;

        // Check required fields
        if (
            !name ||
            !email ||
            !phone ||
            !address ||
            !password ||
            dailyMilkQuantity === undefined ||
            !deliveryTime
        ) {
            return res.status(400).json({
                success: false,
                message: "Please fill all fields"
            });
        }

        // Check email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid email"
            });
        }

        // Check password length
        if (password.length < 6) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 6 characters"
            });
        }

        // Validate milk quantity
        const quantity = Number(dailyMilkQuantity);

        const allowedQuantities = [
            0.25, 0.5, 0.75, 1, 1.5, 2, 2.5, 3
        ];

        if (!allowedQuantities.includes(quantity)) {
            return res.status(400).json({
                success: false,
                message: "Please select a valid milk quantity"
            });
        }

        // Validate delivery time
        const allowedDeliveryTimes = [
            "Morning",
            "Evening",
            "Both"
        ];

        if (!allowedDeliveryTimes.includes(deliveryTime)) {
            return res.status(400).json({
                success: false,
                message: "Please select a valid delivery time"
            });
        }

        // Check existing email
        const existingUser = await User.findOne({
            email: email.toLowerCase()
        });

        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "Email already registered"
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create customer
        const newUser = await User.create({
            name,
            email: email.toLowerCase(),
            phone,
            address,
            password: hashedPassword,
            dailyMilkQuantity: quantity,
            deliveryTime,
            role: "customer",
            status: "pending"
        });

        res.status(201).json({
            success: true,
            message: "Registration successful. Wait for admin approval.",
            user: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email,
                phone: newUser.phone,
                address: newUser.address,
                dailyMilkQuantity: newUser.dailyMilkQuantity,
                deliveryTime: newUser.deliveryTime,
                status: newUser.status
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// ==============================
// CUSTOMER LOGIN
// ==============================

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please enter email and password"
            });
        }

        const user = await User.findOne({
            email: email.toLowerCase()
        });

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        if (user.status !== "approved") {
            return res.status(403).json({
                success: false,
                message: "Your account is not approved by admin yet"
            });
        }

        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "7d"
            }
        );

        res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                address: user.address,
                dailyMilkQuantity: user.dailyMilkQuantity,
                deliveryTime: user.deliveryTime,
                role: user.role
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Export both functions
module.exports = {
    registerUser,
    loginUser
};
