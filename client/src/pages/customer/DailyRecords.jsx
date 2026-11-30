
import { useEffect, useState } from "react";
import {
    CalendarDays,
    Sun,
    Moon,
    IndianRupee,
    ClipboardList,
    Droplets,
    RefreshCw
} from "lucide-react";

import API from "../../api/axios";
import "./DailyRecords.css";

function getOverallStatus(record) {
    if (
        record.morningStatus === "Taken" ||
        record.eveningStatus === "Taken"
    ) {
        return "Taken";
    }

    if (
        record.morningStatus === "Not Taken" ||
        record.eveningStatus === "Not Taken"
    ) {
        return "Not Taken";
    }

    return "No Entry";
}

function getStatusClass(status) {
    if (status === "Taken") return "taken";
    if (status === "Not Taken") return "not-taken";
    return "no-entry";
}

function formatDate(date) {
    return new Date(date).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });
}

function DailyRecords() {
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchRecords = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await API.get("/client/milk-records");

            setRecords(response.data.records || []);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load your milk records."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRecords();
    }, []);

    const totalMilk = records.reduce(
        (sum, record) => sum + Number(record.totalMilk || 0),
        0
    );

    const totalAmount = records.reduce(
        (sum, record) => sum + Number(record.totalAmount || 0),
        0
    );

    return (
        <div className="customer-records-page">

            <div className="records-header">
                <div>
                    <span className="records-tag">MILKCARE CUSTOMER</span>
                    <h1>My Daily Milk Records</h1>
                    <p>Check your daily morning and evening milk details.</p>
                </div>

                <button
                    className="records-refresh-btn"
                    onClick={fetchRecords}
                    disabled={loading}
                >
                    <RefreshCw size={17} />
                    Refresh
                </button>
            </div>

            {error && (
                <div className="records-error">
                    {error}
                </div>
            )}

            {loading ? (
                <div className="records-empty">
                    Loading your milk records...
                </div>
            ) : records.length === 0 ? (
                <div className="records-empty">
                    <ClipboardList size={48} />
                    <h2>No Milk Records Found</h2>
                    <p>
                        Admin has not added your daily milk entry yet.
                        Your records will appear here after entry.
                    </p>
                </div>
            ) : (
                <>
                    <div className="records-summary">

                        <div className="summary-box">
                            <Droplets size={25} />
                            <div>
                                <span>Total Milk</span>
                                <h2>{totalMilk.toFixed(2)} L</h2>
                            </div>
                        </div>

                        <div className="summary-box">
                            <IndianRupee size={25} />
                            <div>
                                <span>Total Amount</span>
                                <h2>₹{totalAmount.toFixed(2)}</h2>
                            </div>
                        </div>

                        <div className="summary-box">
                            <ClipboardList size={25} />
                            <div>
                                <span>Total Entries</span>
                                <h2>{records.length}</h2>
                            </div>
                        </div>

                    </div>

                    <div className="records-list">

                        {records.map((record) => (
                            <div
                                className="daily-record-card"
                                key={record._id}
                            >

                                <div className="record-card-header">
                                    <div>
                                        <h2>
                                            <CalendarDays size={20} />
                                            {formatDate(record.date)}
                                        </h2>

                                        <div className="day-status">
                                            Day Status:
                                            <span className={`record-status ${getStatusClass(getOverallStatus(record))}`}>
                                                {getOverallStatus(record)}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="record-total">
                                        <span>Total Milk</span>
                                        <strong>
                                            {Number(record.totalMilk || 0).toFixed(2)} L
                                        </strong>
                                    </div>
                                </div>

                                <div className="record-sessions">

                                    <div className="record-session">
                                        <div className="session-heading">
                                            <Sun size={22} />
                                            <h3>Morning</h3>
                                        </div>

                                        <span className={`record-status ${getStatusClass(record.morningStatus)}`}>
                                            {record.morningStatus || "No Entry"}
                                        </span>

                                        <p>
                                            Quantity
                                            <strong>
                                                {Number(record.morningQty || 0).toFixed(2)} L
                                            </strong>
                                        </p>

                                        <p>
                                            Rate
                                            <strong>
                                                ₹{Number(record.morningRate || 0).toFixed(2)} / L
                                            </strong>
                                        </p>

                                        <p>
                                            Amount
                                            <strong>
                                                ₹{Number(record.morningAmount || 0).toFixed(2)}
                                            </strong>
                                        </p>
                                    </div>

                                    <div className="record-session">
                                        <div className="session-heading evening">
                                            <Moon size={22} />
                                            <h3>Evening</h3>
                                        </div>

                                        <span className={`record-status ${getStatusClass(record.eveningStatus)}`}>
                                            {record.eveningStatus || "No Entry"}
                                        </span>

                                        <p>
                                            Quantity
                                            <strong>
                                                {Number(record.eveningQty || 0).toFixed(2)} L
                                            </strong>
                                        </p>

                                        <p>
                                            Rate
                                            <strong>
                                                ₹{Number(record.eveningRate || 0).toFixed(2)} / L
                                            </strong>
                                        </p>

                                        <p>
                                            Amount
                                            <strong>
                                                ₹{Number(record.eveningAmount || 0).toFixed(2)}
                                            </strong>
                                        </p>
                                    </div>

                                </div>

                                <div className="record-total-amount">
                                    <span>
                                        <IndianRupee size={18} />
                                        Daily Total Amount
                                    </span>

                                    <strong>
                                        ₹{Number(record.totalAmount || 0).toFixed(2)}
                                    </strong>
                                </div>

                            </div>
                        ))}

                    </div>
                </>
            )}

        </div>
    );
}

export default DailyRecords;
