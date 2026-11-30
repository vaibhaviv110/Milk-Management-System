
import { useEffect, useState } from "react";
import {
    Droplets,
    CalendarDays,
    UserRound,
    Sun,
    Moon,
    Save,
    RotateCcw
} from "lucide-react";

import API from "../../api/axios";
import "./DailyMilkEntry.css";

const quantityOptions = [
    "0.25", "0.5", "0.75", "1",
    "1.5", "2", "2.5", "3"
];

function getTodayDate() {
    const today = new Date();
    const offset = today.getTimezoneOffset();

    return new Date(today.getTime() - offset * 60000)
        .toISOString()
        .split("T")[0];
}

function DailyMilkEntry() {
    const [date, setDate] = useState(getTodayDate());

    const [customers, setCustomers] = useState([]);
    const [customerId, setCustomerId] = useState("");
    const [selectedCustomer, setSelectedCustomer] = useState(null);

    const [morningStatus, setMorningStatus] = useState("Not Taken");
    const [eveningStatus, setEveningStatus] = useState("Not Taken");

    const [morningQty, setMorningQty] = useState("");
    const [eveningQty, setEveningQty] = useState("");

    const [morningRate, setMorningRate] = useState(60);
    const [eveningRate, setEveningRate] = useState(65);

    const [loading, setLoading] = useState(false);
    const [entryLoading, setEntryLoading] = useState(false);
    const [saving, setSaving] = useState("");
    const [error, setError] = useState("");

    // Apply existing record to form
    const applyRecord = (record) => {
        if (!record) {
            setMorningStatus("Not Taken");
            setEveningStatus("Not Taken");
            setMorningQty("");
            setEveningQty("");
            return;
        }

        setMorningStatus(
            record.morningStatus === "Taken" ? "Taken" : "Not Taken"
        );

        setEveningStatus(
            record.eveningStatus === "Taken" ? "Taken" : "Not Taken"
        );

        setMorningQty(
            record.morningStatus === "Taken"
                ? String(record.morningQty || "")
                : ""
        );

        setEveningQty(
            record.eveningStatus === "Taken"
                ? String(record.eveningQty || "")
                : ""
        );
    };

    // Fetch customers and milk rates
    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            setError("");

            try {
                const [customerResponse, rateResponse] =
                    await Promise.all([
                        API.get("/admin/customers"),
                        API.get("/milk-rates")
                    ]);

                const approvedCustomers =
                    (customerResponse.data.customers || []).filter(
                        (customer) => customer.status === "approved"
                    );

                setCustomers(approvedCustomers);

                const rates = rateResponse.data.rates;

                if (rates) {
                    setMorningRate(Number(rates.morningRate));
                    setEveningRate(Number(rates.eveningRate));
                }
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load customers or milk rates."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    // Fetch existing entry when customer or date changes
    useEffect(() => {
        if (!customerId || !date) {
            applyRecord(null);
            return;
        }

        let isActive = true;

        const fetchExistingEntry = async () => {
            setEntryLoading(true);
            setError("");

            try {
                const response = await API.get("/milk");

                const records = response.data.records || [];

                const existingRecord = records.find((record) => {
                    const recordCustomerId =
                        record.customer?._id || record.customer;

                    const recordDate = new Date(record.date)
                        .toISOString()
                        .split("T")[0];

                    return (
                        String(recordCustomerId) === String(customerId) &&
                        recordDate === date
                    );
                });

                if (isActive) {
                    applyRecord(existingRecord || null);
                }
            } catch (err) {
                if (isActive) {
                    setError(
                        err.response?.data?.message ||
                        "Unable to load existing milk entry."
                    );
                    applyRecord(null);
                }
            } finally {
                if (isActive) {
                    setEntryLoading(false);
                }
            }
        };

        fetchExistingEntry();

        return () => {
            isActive = false;
        };
    }, [customerId, date]);

    // Select customer
    const handleCustomerChange = (e) => {
        const id = e.target.value;

        setCustomerId(id);

        const customer = customers.find(
            (item) => item._id === id
        );

        setSelectedCustomer(customer || null);
    };

    // Morning calculations
    const morning =
        morningStatus === "Taken"
            ? Number(morningQty) || 0
            : 0;

    const morningAmount = morning * morningRate;

    // Evening calculations
    const evening =
        eveningStatus === "Taken"
            ? Number(eveningQty) || 0
            : 0;

    const eveningAmount = evening * eveningRate;

    // Total calculations
    const totalMilk = morning + evening;
    const totalAmount = morningAmount + eveningAmount;

    // Save Morning or Evening separately
    const handleSaveSession = async (session) => {
        setError("");

        if (!customerId) {
            setError("Please select a customer.");
            return;
        }

        if (!date) {
            setError("Please select a date.");
            return;
        }

        const isMorning = session === "morning";

        const status = isMorning
            ? morningStatus
            : eveningStatus;

        const quantity = isMorning
            ? morningQty
            : eveningQty;

        if (
            status === "Taken" &&
            (!quantity || Number(quantity) <= 0)
        ) {
            setError("Please select a valid milk quantity.");
            return;
        }

        if (
            status === "Taken" &&
            !quantityOptions.includes(quantity)
        ) {
            setError("Please select a valid quantity.");
            return;
        }

        const entryData = {
            customer: customerId,
            date,
            session
        };

        if (isMorning) {
            entryData.morningStatus = morningStatus;
            entryData.morningQty =
                morningStatus === "Taken"
                    ? Number(morningQty)
                    : 0;
        } else {
            entryData.eveningStatus = eveningStatus;
            entryData.eveningQty =
                eveningStatus === "Taken"
                    ? Number(eveningQty)
                    : 0;
        }

        try {
            setSaving(session);

            const response = await API.post("/milk", entryData);

            // Refresh both sessions from database
            const refreshResponse = await API.get("/milk");

            const records = refreshResponse.data.records || [];

            const updatedRecord = records.find((record) => {
                const recordCustomerId =
                    record.customer?._id || record.customer;

                const recordDate = new Date(record.date)
                    .toISOString()
                    .split("T")[0];

                return (
                    String(recordCustomerId) === String(customerId) &&
                    recordDate === date
                );
            });

            if (updatedRecord) {
                applyRecord(updatedRecord);
            }

            alert(
                response.data.message ||
                `${session === "morning" ? "Morning" : "Evening"} entry saved successfully!`
            );

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to save milk entry."
            );
        } finally {
            setSaving("");
        }
    };

    // Reset form
    const handleReset = () => {
        setCustomerId("");
        setSelectedCustomer(null);

        setMorningStatus("Not Taken");
        setEveningStatus("Not Taken");

        setMorningQty("");
        setEveningQty("");

        setDate(getTodayDate());
        setError("");
    };

    return (
        <div className="daily-entry-page">

            <div className="daily-entry-header">
                <div>
                    <span className="daily-entry-tag">
                        MILKCARE ADMIN
                    </span>

                    <h1>Daily Milk Entry</h1>

                    <p>
                        Record daily morning and evening milk consumption.
                    </p>
                </div>

                <div className="daily-entry-date">
                    <CalendarDays size={19} />
                    {new Date().toLocaleDateString("en-IN")}
                </div>
            </div>

            {error && (
                <div className="entry-error">
                    {error}
                </div>
            )}

            {/* Customer Information */}
            <div className="entry-form-card">

                <div className="entry-section-title">
                    <div className="entry-title-icon">
                        <UserRound />
                    </div>

                    <div>
                        <h2>Customer Information</h2>
                        <p>Select customer and milk entry date</p>
                    </div>
                </div>

                <div className="entry-fields">

                    <div className="entry-field">
                        <label>Select Customer</label>

                        <select
                            value={customerId}
                            onChange={handleCustomerChange}
                            disabled={loading || saving !== ""}
                        >
                            <option value="">
                                {loading
                                    ? "Loading customers..."
                                    : "Choose Customer"}
                            </option>

                            {customers.map((customer) => (
                                <option
                                    key={customer._id}
                                    value={customer._id}
                                >
                                    {customer.name}
                                </option>
                            ))}
                        </select>

                        {!loading && customers.length === 0 && (
                            <small>
                                No approved customers found.
                            </small>
                        )}
                    </div>

                    <div className="entry-field">
                        <label>Select Date</label>

                        <input
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            max={getTodayDate()}
                            disabled={saving !== ""}
                        />
                    </div>

                </div>

                {selectedCustomer && (
                    <div className="selected-customer-info">
                        <p>
                            <strong>Customer:</strong>{" "}
                            {selectedCustomer.name}
                        </p>

                        <p>
                            <strong>Registered Daily Quantity:</strong>{" "}
                            {selectedCustomer.dailyMilkQuantity} L
                        </p>

                        <p>
                            <strong>Delivery Preference:</strong>{" "}
                            {selectedCustomer.deliveryTime}
                        </p>

                        <small>
                            You can change the quantity for this entry.
                            This will not change the customer's registered
                            preference.
                        </small>
                    </div>
                )}

            </div>

            {entryLoading && (
                <p className="entry-loading">
                    Loading existing milk entry...
                </p>
            )}

            {/* Morning and Evening */}
            <div className="milk-session-grid">

                {/* Morning */}
                <div className="entry-form-card session-card">

                    <div className="entry-section-title">
                        <div className="entry-title-icon morning-icon">
                            <Sun />
                        </div>

                        <div>
                            <h2>Morning Milk</h2>
                            <p>Morning delivery details</p>
                        </div>
                    </div>

                    <div className="entry-field">
                        <label>Morning Status</label>

                        <select
                            value={morningStatus}
                            onChange={(e) => {
                                const status = e.target.value;

                                setMorningStatus(status);

                                setMorningQty(
                                    status === "Taken" &&
                                    selectedCustomer?.dailyMilkQuantity
                                        ? String(
                                            selectedCustomer.dailyMilkQuantity
                                        )
                                        : ""
                                );
                            }}
                            disabled={!customerId || entryLoading || saving !== ""}
                        >
                            <option value="Taken">Taken</option>
                            <option value="Not Taken">Not Taken</option>
                        </select>
                    </div>

                    {morningStatus === "Taken" && (
                        <div className="entry-field">
                            <label>Quantity (Litres)</label>

                            <select
                                value={morningQty}
                                onChange={(e) =>
                                    setMorningQty(e.target.value)
                                }
                                disabled={!customerId || entryLoading || saving !== ""}
                            >
                                <option value="">
                                    Select Quantity
                                </option>

                                {quantityOptions.map((qty) => (
                                    <option key={qty} value={qty}>
                                        {qty} L
                                    </option>
                                ))}
                            </select>
                        </div>
                    )}

                    <div className="session-rate">
                        Rate: ₹{morningRate} / L
                    </div>

                    <div className="session-status">
                        Status: <strong>{morningStatus}</strong>
                    </div>

                    <button
                        type="button"
                        className="entry-save-btn"
                        onClick={() => handleSaveSession("morning")}
                        disabled={
                            !customerId ||
                            loading ||
                            entryLoading ||
                            saving !== ""
                        }
                    >
                        <Save size={18} />
                        {saving === "morning"
                            ? "Saving Morning..."
                            : "Save Morning Entry"}
                    </button>

                </div>

                {/* Evening */}
                <div className="entry-form-card session-card">

                    <div className="entry-section-title">
                        <div className="entry-title-icon evening-icon">
                            <Moon />
                        </div>

                        <div>
                            <h2>Evening Milk</h2>
                            <p>Evening delivery details</p>
                        </div>
                    </div>

                    <div className="entry-field">
                        <label>Evening Status</label>

                        <select
                            value={eveningStatus}
                            onChange={(e) => {
                                const status = e.target.value;

                                setEveningStatus(status);

                                setEveningQty(
                                    status === "Taken" &&
                                    selectedCustomer?.dailyMilkQuantity
                                        ? String(
                                            selectedCustomer.dailyMilkQuantity
                                        )
                                        : ""
                                );
                            }}
                            disabled={!customerId || entryLoading || saving !== ""}
                        >
                            <option value="Taken">Taken</option>
                            <option value="Not Taken">Not Taken</option>
                        </select>
                    </div>

                    {eveningStatus === "Taken" && (
                        <div className="entry-field">
                            <label>Quantity (Litres)</label>

                            <select
                                value={eveningQty}
                                onChange={(e) =>
                                    setEveningQty(e.target.value)
                                }
                                disabled={!customerId || entryLoading || saving !== ""}
                            >
                                <option value="">
                                    Select Quantity
                                </option>

                                {quantityOptions.map((qty) => (
                                    <option key={qty} value={qty}>
                                        {qty} L
                                    </option>
                                ))}
                            </select>
                        </div>
                    )}

                    <div className="session-rate">
                        Rate: ₹{eveningRate} / L
                    </div>

                    <div className="session-status">
                        Status: <strong>{eveningStatus}</strong>
                    </div>

                    <button
                        type="button"
                        className="entry-save-btn"
                        onClick={() => handleSaveSession("evening")}
                        disabled={
                            !customerId ||
                            loading ||
                            entryLoading ||
                            saving !== ""
                        }
                    >
                        <Save size={18} />
                        {saving === "evening"
                            ? "Saving Evening..."
                            : "Save Evening Entry"}
                    </button>

                </div>

            </div>

            {/* Summary */}
            <div className="entry-summary-card">

                <div className="entry-summary-heading">
                    <Droplets size={23} />
                    <h2>Daily Milk Summary</h2>
                </div>

                <div className="entry-summary-grid">

                    <div>
                        <span>Morning Milk</span>
                        <h3>{morning.toFixed(2)} L</h3>
                        <small>₹{morningAmount.toFixed(2)}</small>
                    </div>

                    <div>
                        <span>Evening Milk</span>
                        <h3>{evening.toFixed(2)} L</h3>
                        <small>₹{eveningAmount.toFixed(2)}</small>
                    </div>

                    <div>
                        <span>Total Milk</span>
                        <h3>{totalMilk.toFixed(2)} L</h3>
                    </div>

                    <div className="summary-amount">
                        <span>Total Amount</span>
                        <h3>₹ {totalAmount.toFixed(2)}</h3>
                    </div>

                </div>

                <p className="entry-summary-note">
                    Not Taken sessions are not counted as milk consumption.
                </p>

            </div>

            {/* Reset */}
            <div className="entry-actions">

                <button
                    type="button"
                    className="entry-reset-btn"
                    onClick={handleReset}
                    disabled={saving !== ""}
                >
                    <RotateCcw size={18} />
                    Reset
                </button>

            </div>

        </div>
    );
}

export default DailyMilkEntry;
