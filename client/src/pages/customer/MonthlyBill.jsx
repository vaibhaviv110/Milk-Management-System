
import { useEffect, useState, useCallback } from "react";
import {
    Receipt,
    IndianRupee,
    Wallet,
    RefreshCw,
    ClipboardList
} from "lucide-react";

import API from "../../api/axios";
import "./MonthlyBill.css";

function MonthlyBill() {
    const [bills, setBills] = useState([]);
    const [records, setRecords] = useState([]);

    const [summary, setSummary] = useState({
        totalBills: 0,
        totalBillAmount: 0,
        totalPaid: 0,
        remainingAmount: 0
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [refreshing, setRefreshing] = useState(false);

    // Fetch Data from Database
    const fetchBills = useCallback(async (showLoader = true) => {
        try {
            if (showLoader) {
                setRefreshing(true);
            }

            setError("");

            const [billResponse, recordResponse] = await Promise.all([
                API.get("/client/monthly-bills"),
                API.get("/client/milk-records")
            ]);

            setBills(billResponse.data.bills || []);

            setSummary(
                billResponse.data.summary || {
                    totalBills: 0,
                    totalBillAmount: 0,
                    totalPaid: 0,
                    remainingAmount: 0
                }
            );

            setRecords(recordResponse.data.records || []);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load monthly milk details."
            );
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    // Auto Refresh Every 15 Seconds
    useEffect(() => {
        fetchBills(false);

        const interval = setInterval(() => {
            fetchBills(false);
        }, 15000);

        return () => clearInterval(interval);
    }, [fetchBills]);

    // Format Amount
    const formatAmount = (amount) => {
        return `₹${Number(amount || 0).toFixed(2)}`;
    };

    // Format Date
    const formatDate = (date) => {
        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            timeZone: "UTC"
        });
    };

    // Sort Records Date Wise
    const sortedRecords = [...records].sort(
        (a, b) => new Date(a.date) - new Date(b.date)
    );

    // Loading
    if (loading) {
        return (
            <div className="monthly-bill-page">
                <div className="bill-message">
                    Loading monthly bills...
                </div>
            </div>
        );
    }

    return (
        <div className="monthly-bill-page">

            {/* Heading */}
            <div className="bill-heading">
                <div>
                    <h1>Monthly Bills</h1>
                    <p>
                        View your milk records and payment summary
                    </p>
                </div>

                <button
                    className="bill-refresh"
                    onClick={() => fetchBills(true)}
                    disabled={refreshing}
                >
                    <RefreshCw
                        size={17}
                        className={refreshing ? "refresh-spinning" : ""}
                    />
                    {refreshing ? "Refreshing..." : "Refresh"}
                </button>
            </div>

            {error && (
                <div className="bill-error">
                    {error}
                </div>
            )}

            {/* TOP SUMMARY CARDS */}
            <div className="bill-summary-grid">

                <div className="bill-summary-card">
                    <div className="bill-summary-icon blue">
                        <Receipt size={23} />
                    </div>
                    <div>
                        <span>Total Bills</span>
                        <h2>{summary.totalBills}</h2>
                    </div>
                </div>

                <div className="bill-summary-card">
                    <div className="bill-summary-icon purple">
                        <IndianRupee size={23} />
                    </div>
                    <div>
                        <span>Total Bill Amount</span>
                        <h2>
                            {formatAmount(summary.totalBillAmount)}
                        </h2>
                    </div>
                </div>

                <div className="bill-summary-card">
                    <div className="bill-summary-icon green">
                        <Wallet size={23} />
                    </div>
                    <div>
                        <span>Total Paid</span>
                        <h2>
                            {formatAmount(summary.totalPaid)}
                        </h2>
                    </div>
                </div>

                <div className="bill-summary-card">
                    <div className="bill-summary-icon orange">
                        <IndianRupee size={23} />
                    </div>
                    <div>
                        <span>Remaining Amount</span>
                        <h2>
                            {formatAmount(summary.remainingAmount)}
                        </h2>
                    </div>
                </div>

            </div>

            {/* DATE WISE DAILY RECORDS TABLE */}
            <div className="monthly-bill-card">

                <div className="daily-record-section">

                    <div className="daily-record-heading">
                        <div>
                            <h3>
                                <ClipboardList size={20} />
                                Daily Milk Records
                            </h3>
                            <p>
                                Date-wise milk consumption details
                            </p>
                        </div>

                        <span className="daily-record-count">
                            {records.length} Entries
                        </span>
                    </div>

                    {sortedRecords.length === 0 ? (

                        <div className="no-daily-records">
                            No daily milk records available yet.
                        </div>

                    ) : (

                        <div className="daily-record-table-wrapper">

                            <table className="daily-record-table">
                                <thead>
                                    <tr>
                                        <th>Date</th>
                                        <th>Morning Status</th>
                                        <th>Morning Qty</th>
                                        <th>Evening Status</th>
                                        <th>Evening Qty</th>
                                        <th>Total Milk</th>
                                        <th>Daily Amount</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {sortedRecords.map((record) => (
                                        <tr key={record._id}>

                                            <td>
                                                {formatDate(record.date)}
                                            </td>

                                            <td>
                                                <span className={`daily-status ${String(record.morningStatus || "").toLowerCase().replace(" ", "-")}`}>
                                                    {record.morningStatus}
                                                </span>
                                            </td>

                                            <td>
                                                {Number(record.morningQty || 0).toFixed(2)} L
                                            </td>

                                            <td>
                                                <span className={`daily-status ${String(record.eveningStatus || "").toLowerCase().replace(" ", "-")}`}>
                                                    {record.eveningStatus}
                                                </span>
                                            </td>

                                            <td>
                                                {Number(record.eveningQty || 0).toFixed(2)} L
                                            </td>

                                            <td>
                                                <strong>
                                                    {Number(record.totalMilk || 0).toFixed(2)} L
                                                </strong>
                                            </td>

                                            <td>
                                                <strong>
                                                    {formatAmount(record.totalAmount)}
                                                </strong>
                                            </td>

                                        </tr>
                                    ))}
                                </tbody>

                            </table>

                        </div>
                    )}

                </div>

                {/* BOTTOM TOTAL AMOUNT */}
                {records.length > 0 && (
                    <div className="bill-footer">
                        <span>Total Amount</span>
                        <strong>
                            {formatAmount(summary.totalBillAmount)}
                        </strong>
                    </div>
                )}

            </div>

        </div>
    );
}

export default MonthlyBill;
