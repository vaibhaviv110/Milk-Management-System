
import { useState } from "react";
import {
    Milk,
    CalendarDays,
    IndianRupee,
    Printer,
    Clock3,
    AlertCircle
} from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";
import "./MonthlyBill.css";

function MonthlyBill() {
    const { t, language } = useLanguage();

    const [selectedMonth, setSelectedMonth] = useState(
        new Date().toISOString().slice(0, 7)
    );

    const formatMonth = (month) => {
        if (!month) return "";

        const [year, monthNumber] = month.split("-");

        return new Date(
            Number(year),
            Number(monthNumber) - 1
        ).toLocaleDateString(
            language === "Gujarati" ? "gu-IN" : "en-IN",
            {
                month: "long",
                year: "numeric"
            }
        );
    };

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="monthly-bill-page">

            {/* Page Heading */}
            <div className="bill-page-heading">
                <div>
                    <span className="bill-heading-tag">
                        <Milk size={17} /> {t("milkCareCustomer")}
                    </span>

                    <h1>{t("monthlyMilkBill")}</h1>

                    <p>{t("monthlyBillDescription")}</p>
                </div>

                <button
                    className="bill-print-btn"
                    onClick={handlePrint}
                >
                    <Printer size={18} />
                    {t("printBill")}
                </button>
            </div>

            {/* Customer Information */}
            <div className="bill-customer-card">

                <div className="bill-customer-icon">
                    <Milk size={30} />
                </div>

                <div className="bill-customer-info">
                    <span>{t("customerName")}</span>
                    <h3>--</h3>
                </div>

                <div className="bill-customer-info">
                    <span>{t("customerId")}</span>
                    <h3>--</h3>
                </div>

                <div className="bill-customer-info">
                    <span>{t("milkRate")}</span>
                    <h3>--</h3>
                </div>

            </div>

            {/* Month Selection */}
            <div className="bill-month-selection">

                <div>
                    <h3>{t("monthlySummary")}</h3>
                    <p>{t("monthlySummaryDescription")}</p>
                </div>

                <div className="bill-month-input">
                    <CalendarDays size={19} />

                    <input
                        type="month"
                        value={selectedMonth}
                        onChange={(e) => setSelectedMonth(e.target.value)}
                    />
                </div>

            </div>

            {/* Summary Cards */}
            <div className="bill-summary-grid">

                <div className="bill-summary-card">
                    <div className="summary-icon blue-icon">
                        <Milk size={25} />
                    </div>

                    <div>
                        <span>{t("totalMilk")}</span>
                        <h2>-- L</h2>
                        <small>{t("milkConsumed")}</small>
                    </div>
                </div>

                <div className="bill-summary-card">
                    <div className="summary-icon purple-icon">
                        <CalendarDays size={25} />
                    </div>

                    <div>
                        <span>{t("milkTakenDays")}</span>
                        <h2>--</h2>
                        <small>{t("daysWithMilkTaken")}</small>
                    </div>
                </div>

                <div className="bill-summary-card">
                    <div className="summary-icon green-icon">
                        <IndianRupee size={25} />
                    </div>

                    <div>
                        <span>{t("totalBill")}</span>
                        <h2>--</h2>
                        <small>{t("calculatedAmount")}</small>
                    </div>
                </div>

                <div className="bill-summary-card">
                    <div className="summary-icon orange-icon">
                        <Clock3 size={25} />
                    </div>

                    <div>
                        <span>{t("noEntryDays")}</span>
                        <h2>--</h2>
                        <small>{t("recordsNotEntered")}</small>
                    </div>
                </div>

            </div>

            {/* Daily Records Table */}
            <div className="bill-table-section">

                <div className="bill-table-heading">
                    <div>
                        <h2>{t("dailyMilkCalculation")}</h2>

                        <p>
                            {t("dailyRecordsFor")} {formatMonth(selectedMonth)}
                        </p>
                    </div>

                    <span className="bill-rate-label">
                        {t("rate")}: --
                    </span>
                </div>

                <div className="bill-table-wrapper">

                    <table className="bill-table">

                        <thead>
                            <tr>
                                <th>{t("date")}</th>
                                <th>{t("morning")}</th>
                                <th>{t("morningAmount")}</th>
                                <th>{t("evening")}</th>
                                <th>{t("eveningAmount")}</th>
                                <th>{t("totalMilk")}</th>
                                <th>{t("dailyAmount")}</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td colSpan="7" className="bill-empty">
                                    <div className="bill-empty-content">
                                        <div className="bill-empty-icon">
                                            <Milk size={35} />
                                        </div>

                                        <h3>{t("noMilkRecordsAvailable")}</h3>

                                        <p>
                                            {t("monthlyBillEmptyDescription")}
                                        </p>
                                    </div>
                                </td>
                            </tr>
                        </tbody>

                    </table>

                </div>

                <div className="bill-table-note">
                    <AlertCircle size={17} />

                    {t("noEntryNote")}
                </div>

            </div>

            {/* Final Bill */}
            <div className="bill-total-section">

                <div>
                    <span>{t("monthlyMilkTotal")}</span>
                    <h2>-- {t("litres")}</h2>
                </div>

                <div>
                    <span>{t("monthlyAmount")}</span>
                    <h2>--</h2>
                </div>

            </div>

            <div className="bill-footer-note">
                <AlertCircle size={18} />

                {t("monthlyBillFooterNote")}
            </div>

        </div>
    );
}

export default MonthlyBill;
