
import { useEffect, useState, useCallback } from "react";
import {
    Receipt,
    IndianRupee,
    Wallet,
    RefreshCw,
    ClipboardList
} from "lucide-react";

import API from "../../api/axios";
import { useLanguage } from "../../context/LanguageContext";
import "./MonthlyBill.css";

function MonthlyBill() {
    const { t, language } = useLanguage();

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
                t("unableToLoadMonthlyBills")
            );
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, [t]);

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
        return new Date(date).toLocaleDateString(
            language === "Gujarati" ? "gu-IN" : "en-IN",
            {
                day: "2-digit",
                month: "short",
                year: "numeric",
                timeZone: "UTC"
            }
        );
    };

    // Translate Status
    const translateStatus = (status) => {
        if (status === "Taken") return t("taken");
        if (status === "Not Taken") return t("notTaken");
        if (status === "No Entry") return t("noEntry");

        return status || t("noEntry");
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
                    {t("loadingMonthlyBills")}
                </div>
            </div>
        );
    }

    return (
        <div className="monthly-bill-page">

            {/* Heading */}
            <div className="bill-heading">
                <div>
                    <h1>{t("monthlyBills")}</h1>
                    <p>
                        {t("monthlyBillsDescription")}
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
                    {refreshing
                        ? t("refreshing")
                        : t("refresh")}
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
                        <span>{t("totalBills")}</span>
                        <h2>{summary.totalBills}</h2>
                    </div>
                </div>

                <div className="bill-summary-card">
                    <div className="bill-summary-icon purple">
                        <IndianRupee size={23} />
                    </div>
                    <div>
                        <span>{t("totalBillAmount")}</span>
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
                        <span>{t("totalPaid")}</span>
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
                        <span>{t("remainingAmount")}</span>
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
                                {t("dailyMilkRecords")}
                            </h3>
                            <p>
                                {t("dateWiseMilkDetails")}
                            </p>
                        </div>

                        <span className="daily-record-count">
                            {records.length} {t("entries")}
                        </span>
                    </div>

                    {sortedRecords.length === 0 ? (

                        <div className="no-daily-records">
                            {t("noDailyMilkRecords")}
                        </div>

                    ) : (

                        <div className="daily-record-table-wrapper">

                            <table className="daily-record-table">
                                <thead>
                                    <tr>
                                        <th>{t("date")}</th>
                                        <th>{t("morningStatus")}</th>
                                        <th>{t("morningQty")}</th>
                                        <th>{t("eveningStatus")}</th>
                                        <th>{t("eveningQty")}</th>
                                        <th>{t("totalMilk")}</th>
                                        <th>{t("dailyAmount")}</th>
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
                                                    {translateStatus(record.morningStatus)}
                                                </span>
                                            </td>

                                            <td>
                                                {Number(record.morningQty || 0).toFixed(2)} L
                                            </td>

                                            <td>
                                                <span className={`daily-status ${String(record.eveningStatus || "").toLowerCase().replace(" ", "-")}`}>
                                                    {translateStatus(record.eveningStatus)}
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
                        <span>{t("totalAmount")}</span>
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
