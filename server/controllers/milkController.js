
const MilkRecord = require("../models/MilkRecord");
const User = require("../models/User");
const MilkRate = require("../models/MilkRate");
const MonthlyBill = require("../models/MonthlyBill");

// Automatically Calculate and Update Monthly Bill
const updateMonthlyBill = async (customerId, entryDate) => {
    const month = entryDate.getUTCMonth() + 1;
    const year = entryDate.getUTCFullYear();

    const startDate = new Date(Date.UTC(year, month - 1, 1));
    const endDate = new Date(Date.UTC(year, month, 1));

    const records = await MilkRecord.find({
        customer: customerId,
        date: {
            $gte: startDate,
            $lt: endDate
        }
    });

    let totalMorningMilk = 0;
    let totalEveningMilk = 0;
    let totalMorningAmount = 0;
    let totalEveningAmount = 0;

    records.forEach((record) => {
        if (record.morningStatus === "Taken") {
            totalMorningMilk += Number(record.morningQty || 0);
            totalMorningAmount += Number(record.morningAmount || 0);
        }

        if (record.eveningStatus === "Taken") {
            totalEveningMilk += Number(record.eveningQty || 0);
            totalEveningAmount += Number(record.eveningAmount || 0);
        }
    });

    const totalMilk = totalMorningMilk + totalEveningMilk;
    const totalAmount = totalMorningAmount + totalEveningAmount;

    // Preserve existing payment details
    const existingBill = await MonthlyBill.findOne({
        customer: customerId,
        month,
        year
    });

    const paidAmount = Number(existingBill?.paidAmount || 0);

    let paymentStatus = "Pending";

    if (paidAmount >= totalAmount && totalAmount > 0) {
        paymentStatus = "Paid";
    } else if (paidAmount > 0) {
        paymentStatus = "Partial";
    }

    const monthlyBill = await MonthlyBill.findOneAndUpdate(
        {
            customer: customerId,
            month,
            year
        },
        {
            $set: {
                totalMorningMilk,
                totalEveningMilk,
                totalMilk,
                totalMorningAmount,
                totalEveningAmount,
                totalAmount,
                paidAmount,
                paymentStatus,
                generatedAt: new Date()
            },
            $setOnInsert: {
                customer: customerId,
                month,
                year
            }
        },
        {
            new: true,
            upsert: true,
            runValidators: true,
            setDefaultsOnInsert: true
        }
    );

    return monthlyBill;
};


// Create Daily Milk Entry
const createMilkEntry = async (req, res) => {
    try {
        const {
            customer,
            date,
            session,
            morningStatus,
            morningQty,
            eveningStatus,
            eveningQty
        } = req.body;

        // 1. Validate required fields
        if (!customer || !date || !session) {
            return res.status(400).json({
                success: false,
                message: "Customer, date and session are required."
            });
        }

        // 2. Validate session
        if (!["morning", "evening"].includes(session)) {
            return res.status(400).json({
                success: false,
                message: "Invalid session. Use morning or evening."
            });
        }

        // 3. Check approved customer
        const customerExists = await User.findOne({
            _id: customer,
            role: "customer",
            status: "approved"
        });

        if (!customerExists) {
            return res.status(404).json({
                success: false,
                message: "Approved customer not found."
            });
        }

        // 4. Validate date
        const entryDate = new Date(date);

        if (Number.isNaN(entryDate.getTime())) {
            return res.status(400).json({
                success: false,
                message: "Invalid date."
            });
        }

        // 5. Normalize date to UTC day
        const startDate = new Date(Date.UTC(
            entryDate.getUTCFullYear(),
            entryDate.getUTCMonth(),
            entryDate.getUTCDate()
        ));

        const endDate = new Date(Date.UTC(
            entryDate.getUTCFullYear(),
            entryDate.getUTCMonth(),
            entryDate.getUTCDate() + 1
        ));

        // 6. Get Admin Saved Milk Rates
        let rates = await MilkRate.findOne({
            rateType: "default"
        });

        if (!rates) {
            rates = await MilkRate.create({
                rateType: "default",
                morningRate: 60,
                eveningRate: 65,
                updatedBy: req.user._id
            });
        }

        const mRate = Number(rates.morningRate);
        const eRate = Number(rates.eveningRate);

        if (
            !Number.isFinite(mRate) ||
            !Number.isFinite(eRate) ||
            mRate < 0 ||
            eRate < 0
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid milk rates."
            });
        }

        // 7. Find existing record for customer and date
        let record = await MilkRecord.findOne({
            customer,
            date: {
                $gte: startDate,
                $lt: endDate
            }
        });

        // 8. Prevent duplicate Morning Entry
        if (
            record &&
            session === "morning" &&
            ["Taken", "Not Taken"].includes(record.morningStatus)
        ) {
            return res.status(409).json({
                success: false,
                message: "Morning entry is already saved for this customer and date."
            });
        }

        // 9. Prevent duplicate Evening Entry
        if (
            record &&
            session === "evening" &&
            ["Taken", "Not Taken"].includes(record.eveningStatus)
        ) {
            return res.status(409).json({
                success: false,
                message: "Evening entry is already saved for this customer and date."
            });
        }

        // 10. Validate and Save Morning Entry
        if (session === "morning") {
            const status = morningStatus;
            const qty = status === "Taken"
                ? Number(morningQty)
                : 0;

            if (
                !["Taken", "Not Taken"].includes(status) ||
                !Number.isFinite(qty) ||
                qty < 0 ||
                (status === "Taken" && qty <= 0)
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Please select a valid morning quantity."
                });
            }

            // Create one daily record if it does not exist
            if (!record) {
                record = new MilkRecord({
                    customer,
                    date: startDate,
                    enteredBy: req.user._id
                });
            }

            record.morningStatus = status;
            record.morningQty = qty;
            record.morningRate = mRate;
            record.morningAmount =
                status === "Taken" ? qty * mRate : 0;
        }

        // 11. Validate and Save Evening Entry
        if (session === "evening") {
            const status = eveningStatus;
            const qty = status === "Taken"
                ? Number(eveningQty)
                : 0;

            if (
                !["Taken", "Not Taken"].includes(status) ||
                !Number.isFinite(qty) ||
                qty < 0 ||
                (status === "Taken" && qty <= 0)
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Please select a valid evening quantity."
                });
            }

            // Create one daily record if it does not exist
            if (!record) {
                record = new MilkRecord({
                    customer,
                    date: startDate,
                    enteredBy: req.user._id
                });
            }

            record.eveningStatus = status;
            record.eveningQty = qty;
            record.eveningRate = eRate;
            record.eveningAmount =
                status === "Taken" ? qty * eRate : 0;
        }

        // 12. Recalculate Daily Totals
        record.totalMilk =
            Number(record.morningQty || 0) +
            Number(record.eveningQty || 0);

        record.totalAmount =
            Number(record.morningAmount || 0) +
            Number(record.eveningAmount || 0);

        // 13. Save Record
        await record.save();

        // 14. Automatically Update Monthly Bill
        const monthlyBill = await updateMonthlyBill(
            customer,
            startDate
        );

        return res.status(200).json({
            success: true,
            message: `${session} milk entry saved successfully.`,
            record,
            monthlyBill
        });

    } catch (error) {
        // Duplicate daily record protection
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Daily record already exists. Please check the saved entry."
            });
        }

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Get All Daily Milk Entries
const getMilkEntries = async (req, res) => {
    try {
        const records = await MilkRecord.find()
            .populate("customer", "name email phone")
            .populate("enteredBy", "name")
            .sort({ date: -1 });

        return res.status(200).json({
            success: true,
            records
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    createMilkEntry,
    getMilkEntries
};
