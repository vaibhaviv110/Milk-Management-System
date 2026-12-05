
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
import { useLanguage } from "../../context/LanguageContext";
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

function formatDate(date, language) {
    return new Date(date).toLocaleDateString(
        language === "Gujarati" ? "gu-IN" : "en-IN",
        {
            day: "2-digit",
            month: "short",
            year: "numeric"
        }
    );
}

function DailyRecords() {
    const { t, language } = useLanguage();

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
                t("unableToLoadRecords")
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

    const translateStatus = (status) => {
        if (status === "Taken") return t("taken");
        if (status === "Not Taken") return t("notTaken");
        return t("noEntry");
    };

    return (
        <div className="customer-records-page">

            <div className="records-header">
                <div>
                    <span className="records-tag">
                        {t("milkCareCustomer")}
                    </span>

                    <h1>{t("myDailyMilkRecords")}</h1>

                    <p>{t("dailyRecordsDescription")}</p>
                </div>

                <button
                    className="records-refresh-btn"
                    onClick={fetchRecords}
                    disabled={loading}
                >
                    <RefreshCw size={17} />
                    {t("refresh")}
                </button>
            </div>

            {error && (
                <div className="records-error">
                    {error}
                </div>
            )}

            {loading ? (
                <div className="records-empty">
                    {t("loadingMilkRecords")}
                </div>
            ) : records.length === 0 ? (
                <div className="records-empty">
                    <ClipboardList size={48} />

                    <h2>{t("noMilkRecordsFound")}</h2>

                    <p>
                        {t("noDailyRecordsDescription")}
                    </p>
                </div>
            ) : (
                <>
                    <div className="records-summary">

                        <div className="summary-box">
                            <Droplets size={25} />
                            <div>
                                <span>{t("totalMilk")}</span>
                                <h2>{totalMilk.toFixed(2)} L</h2>
                            </div>
                        </div>

                        <div className="summary-box">
                            <IndianRupee size={25} />
                            <div>
                                <span>{t("totalAmount")}</span>
                                <h2>₹{totalAmount.toFixed(2)}</h2>
                            </div>
                        </div>

                        <div className="summary-box">
                            <ClipboardList size={25} />
                            <div>
                                <span>{t("totalEntries")}</span>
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
                                            {formatDate(record.date, language)}
                                        </h2>

                                        <div className="day-status">
                                            {t("dayStatus")}:

                                            <span className={`record-status ${getStatusClass(getOverallStatus(record))}`}>
                                                {translateStatus(getOverallStatus(record))}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="record-total">
                                        <span>{t("totalMilk")}</span>

                                        <strong>
                                            {Number(record.totalMilk || 0).toFixed(2)} L
                                        </strong>
                                    </div>
                                </div>

                                <div className="record-sessions">

                                    {/* Morning */}
                                    <div className="record-session">
                                        <div className="session-heading">
                                            <Sun size={22} />
                                            <h3>{t("morning")}</h3>
                                        </div>

                                        <span className={`record-status ${getStatusClass(record.morningStatus)}`}>
                                            {translateStatus(record.morningStatus)}
                                        </span>

                                        <p>
                                            {t("quantity")}
                                            <strong>
                                                {Number(record.morningQty || 0).toFixed(2)} L
                                            </strong>
                                        </p>

                                        <p>
                                            {t("rate")}
                                            <strong>
                                                ₹{Number(record.morningRate || 0).toFixed(2)} / L
                                            </strong>
                                        </p>

                                        <p>
                                            {t("amount")}
                                            <strong>
                                                ₹{Number(record.morningAmount || 0).toFixed(2)}
                                            </strong>
                                        </p>
                                    </div>

                                    {/* Evening */}
                                    <div className="record-session">
                                        <div className="session-heading evening">
                                            <Moon size={22} />
                                            <h3>{t("evening")}</h3>
                                        </div>

                                        <span className={`record-status ${getStatusClass(record.eveningStatus)}`}>
                                            {translateStatus(record.eveningStatus)}
                                        </span>

                                        <p>
                                            {t("quantity")}
                                            <strong>
                                                {Number(record.eveningQty || 0).toFixed(2)} L
                                            </strong>
                                        </p>

                                        <p>
                                            {t("rate")}
                                            <strong>
                                                ₹{Number(record.eveningRate || 0).toFixed(2)} / L
                                            </strong>
                                        </p>

                                        <p>
                                            {t("amount")}
                                            <strong>
                                                ₹{Number(record.eveningAmount || 0).toFixed(2)}
                                            </strong>
                                        </p>
                                    </div>

                                </div>

                                <div className="record-total-amount">
                                    <span>
                                        <IndianRupee size={18} />
                                        {t("dailyTotalAmount")}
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
