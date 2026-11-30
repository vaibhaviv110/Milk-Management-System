
import { useState } from "react";
import {
    Milk,
    CalendarDays,
    IndianRupee,
    Printer,
    Clock3,
    AlertCircle
} from "lucide-react";

import "./MonthlyBill.css";

function MonthlyBill() {
    const [selectedMonth, setSelectedMonth] = useState(
        new Date().toISOString().slice(0, 7)
    );

    const formatMonth = (month) => {
        if (!month) return "";

        const [year, monthNumber] = month.split("-");

        return new Date(
            Number(year),
            Number(monthNumber) - 1
        ).toLocaleDateString("en-IN", {
            month: "long",
            year: "numeric"
        });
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
                        <Milk size={17} /> MILKCARE CUSTOMER
                    </span>

                    <h1>Monthly Milk Bill</h1>

                    <p>
                        Check your daily milk usage and monthly bill details.
                    </p>
                </div>

                <button
                    className="bill-print-btn"
                    onClick={handlePrint}
                >
                    <Printer size={18} />
                    Print Bill
                </button>
            </div>

            {/* Customer Information */}
            <div className="bill-customer-card">

                <div className="bill-customer-icon">
                    <Milk size={30} />
                </div>

                <div className="bill-customer-info">
                    <span>Customer Name</span>
                    <h3>--</h3>
                </div>

                <div className="bill-customer-info">
                    <span>Customer ID</span>
                    <h3>--</h3>
                </div>

                <div className="bill-customer-info">
                    <span>Milk Rate</span>
                    <h3>--</h3>
                </div>

            </div>

            {/* Month Selection */}
            <div className="bill-month-selection">

                <div>
                    <h3>Monthly Summary</h3>
                    <p>
                        View your selected month's milk calculation.
                    </p>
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
                        <span>Total Milk</span>
                        <h2>-- L</h2>
                        <small>Milk consumed</small>
                    </div>
                </div>

                <div className="bill-summary-card">
                    <div className="summary-icon purple-icon">
                        <CalendarDays size={25} />
                    </div>

                    <div>
                        <span>Milk Taken Days</span>
                        <h2>--</h2>
                        <small>Days with milk taken</small>
                    </div>
                </div>

                <div className="bill-summary-card">
                    <div className="summary-icon green-icon">
                        <IndianRupee size={25} />
                    </div>

                    <div>
                        <span>Total Bill</span>
                        <h2>--</h2>
                        <small>Calculated amount</small>
                    </div>
                </div>

                <div className="bill-summary-card">
                    <div className="summary-icon orange-icon">
                        <Clock3 size={25} />
                    </div>

                    <div>
                        <span>No Entry Days</span>
                        <h2>--</h2>
                        <small>Records not entered</small>
                    </div>
                </div>

            </div>

            {/* Daily Records Table */}
            <div className="bill-table-section">

                <div className="bill-table-heading">
                    <div>
                        <h2>Daily Milk Calculation</h2>

                        <p>
                            Daily records for {formatMonth(selectedMonth)}
                        </p>
                    </div>

                    <span className="bill-rate-label">
                        Rate: --
                    </span>
                </div>

                <div className="bill-table-wrapper">

                    <table className="bill-table">

                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>Morning</th>
                                <th>Morning Amount</th>
                                <th>Evening</th>
                                <th>Evening Amount</th>
                                <th>Total Milk</th>
                                <th>Daily Amount</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td colSpan="7" className="bill-empty">
                                    <div className="bill-empty-content">
                                        <div className="bill-empty-icon">
                                            <Milk size={35} />
                                        </div>

                                        <h3>No Milk Records Available</h3>

                                        <p>
                                            Your daily milk records and monthly
                                            calculations will appear here once
                                            your account is connected to the
                                            database.
                                        </p>
                                    </div>
                                </td>
                            </tr>
                        </tbody>

                    </table>

                </div>

                <div className="bill-table-note">
                    <AlertCircle size={17} />

                    No Entry means the record has not been entered.
                    It will not be treated as a confirmed zero-milk entry.
                </div>

            </div>

            {/* Final Bill */}
            <div className="bill-total-section">

                <div>
                    <span>Monthly Milk Total</span>
                    <h2>-- Litres</h2>
                </div>

                <div>
                    <span>Monthly Amount</span>
                    <h2>--</h2>
                </div>

            </div>

            <div className="bill-footer-note">
                <AlertCircle size={18} />

                Your monthly bill will be calculated from actual daily
                milk records stored in the database.
            </div>

        </div>
    );
}

export default MonthlyBill;
