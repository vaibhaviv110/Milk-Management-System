
import { useState, useEffect } from "react";
import {
    Calculator,
    CalendarDays,
    Users,
    IndianRupee,
    Droplets,
    Search,
    Download
} from "lucide-react";

import API from "../../api/axios";
import "./MonthlyBills.css";

function MonthlyBills() {
    const today = new Date();

    const [month, setMonth] = useState(
        String(today.getMonth() + 1).padStart(2, "0")
    );

    const [year, setYear] = useState(String(today.getFullYear()));
    const [search, setSearch] = useState("");

    const [bills, setBills] = useState([]);
    const [summary, setSummary] = useState({
        totalCustomers: 0,
        totalMilk: 0,
        totalCollection: 0,
        paidAmount: 0,
        pendingAmount: 0
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Get Monthly Bills From Backend
    useEffect(() => {
        const fetchMonthlyBills = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await API.get(
                    `/admin/monthly-bills?month=${month}&year=${year}`
                );

                if (response.data.success) {
                    setBills(response.data.bills || []);

                    setSummary({
                        totalCustomers: response.data.summary?.totalCustomers || 0,
                        totalMilk: response.data.summary?.totalMilk || 0,
                        totalCollection: response.data.summary?.totalCollection || 0,
                        paidAmount: response.data.summary?.paidAmount || 0,
                        pendingAmount: response.data.summary?.pendingAmount || 0
                    });
                } else {
                    setBills([]);
                    setError("Unable to load monthly bills.");
                }

            } catch (error) {
                console.error("Monthly Bills Error:", error);

                setBills([]);
                setSummary({
                    totalCustomers: 0,
                    totalMilk: 0,
                    totalCollection: 0,
                    paidAmount: 0,
                    pendingAmount: 0
                });

                setError(
                    error.response?.data?.message ||
                    "Failed to load monthly bills."
                );

            } finally {
                setLoading(false);
            }
        };

        fetchMonthlyBills();
    }, [month, year]);

    // Search Customers
    const filteredBills = bills.filter((bill) =>
        bill.customerName?.toLowerCase().includes(search.toLowerCase())
    );

    const totalMilk = Number(summary.totalMilk);
    const totalAmount = Number(summary.totalCollection);
    const paidAmount = Number(summary.paidAmount);
    const pendingAmount = Number(summary.pendingAmount);

    const monthName = new Date(
        Number(year),
        Number(month) - 1
    ).toLocaleString("en-IN", { month: "long" });

    // Export Bills CSV
    const handleDownload = () => {
        if (filteredBills.length === 0) {
            alert("No bills available to export.");
            return;
        }

        const headers = [
            "Customer",
            "Morning Milk",
            "Evening Milk",
            "Total Milk",
            "Bill Amount",
            "Paid Amount",
            "Pending Amount",
            "Payment Status"
        ];

        const rows = filteredBills.map((bill) => [
            bill.customerName,
            bill.morningMilk,
            bill.eveningMilk,
            bill.totalMilk,
            bill.totalAmount,
            bill.paidAmount,
            bill.pendingAmount,
            bill.paymentStatus
        ]);

        const csvContent = [
            headers,
            ...rows
        ].map((row) =>
            row.map((value) =>
                `"${String(value ?? "").replace(/"/g, '""')}"`
            ).join(",")
        ).join("\n");

        const blob = new Blob(
            ["\uFEFF" + csvContent],
            { type: "text/csv;charset=utf-8;" }
        );

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = `Monthly-Bills-${monthName}-${year}.csv`;

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        URL.revokeObjectURL(url);
    };

    return (
        <div className="monthly-bills-page">

            {/* Header */}
            <div className="bills-header">
                <div>
                    <span className="bills-tag">MILKCARE ADMIN</span>
                    <h1>Monthly Bills</h1>
                    <p>View and manage monthly customer milk bills.</p>
                </div>

                <div className="bills-month-label">
                    <CalendarDays size={19} />
                    {monthName} {year}
                </div>
            </div>

            {/* Month Filter */}
            <div className="bills-filter-card">

                <div className="bills-filter-title">
                    <CalendarDays size={21} />
                    <div>
                        <h3>Select Billing Period</h3>
                        <p>Choose month and year to view bills</p>
                    </div>
                </div>

                <div className="bills-filter-fields">

                    <div>
                        <label>Month</label>
                        <select
                            value={month}
                            onChange={(e) => setMonth(e.target.value)}
                        >
                            {Array.from({ length: 12 }, (_, i) => {
                                const value = String(i + 1).padStart(2, "0");

                                return (
                                    <option key={value} value={value}>
                                        {new Date(2026, i).toLocaleString(
                                            "en-IN",
                                            { month: "long" }
                                        )}
                                    </option>
                                );
                            })}
                        </select>
                    </div>

                    <div>
                        <label>Year</label>
                        <select
                            value={year}
                            onChange={(e) => setYear(e.target.value)}
                        >
                            {Array.from({ length: 6 }, (_, i) => {
                                const value = String(
                                    today.getFullYear() - 3 + i
                                );

                                return (
                                    <option key={value} value={value}>
                                        {value}
                                    </option>
                                );
                            })}
                        </select>
                    </div>

                </div>
            </div>

            {/* Summary Cards */}
            <div className="bills-stats">

                <div className="bill-stat-card">
                    <div className="bill-stat-icon blue">
                        <Users />
                    </div>
                    <div>
                        <p>Total Customers</p>
                        <h2>{summary.totalCustomers}</h2>
                    </div>
                </div>

                <div className="bill-stat-card">
                    <div className="bill-stat-icon purple">
                        <Droplets />
                    </div>
                    <div>
                        <p>Total Milk</p>
                        <h2>{totalMilk.toFixed(2)} L</h2>
                    </div>
                </div>

                <div className="bill-stat-card">
                    <div className="bill-stat-icon green">
                        <IndianRupee />
                    </div>
                    <div>
                        <p>Total Collection</p>
                        <h2>₹ {totalAmount.toFixed(2)}</h2>
                    </div>
                </div>

                <div className="bill-stat-card">
                    <div className="bill-stat-icon orange">
                        <Calculator />
                    </div>
                    <div>
                        <p>Pending Amount</p>
                        <h2>₹ {pendingAmount.toFixed(2)}</h2>
                    </div>
                </div>

            </div>

            {/* Bill Table */}
            <div className="bills-table-card">

                <div className="bills-table-heading">
                    <div>
                        <h2>Customer Monthly Bills</h2>
                        <p>
                            Billing period: {monthName} {year}
                        </p>
                    </div>

                    <button
                        className="bill-export-btn"
                        onClick={handleDownload}
                        disabled={loading || filteredBills.length === 0}
                    >
                        <Download size={17} />
                        Export Bills
                    </button>
                </div>

                <div className="bills-search">
                    <Search size={18} />
                    <input
                        type="text"
                        placeholder="Search customer..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <div className="bills-table-wrapper">
                    <table className="bills-table">
                        <thead>
                            <tr>
                                <th>Customer</th>
                                <th>Morning (L)</th>
                                <th>Evening (L)</th>
                                <th>Total Milk</th>
                                <th>Bill Amount</th>
                                <th>Payment Status</th>
                            </tr>
                        </thead>

                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan="6">
                                        <div className="bills-empty">
                                            <h3>Loading Monthly Bills...</h3>
                                            <p>Please wait.</p>
                                        </div>
                                    </td>
                                </tr>
                            ) : error ? (
                                <tr>
                                    <td colSpan="6">
                                        <div className="bills-empty">
                                            <h3>Something Went Wrong</h3>
                                            <p>{error}</p>
                                        </div>
                                    </td>
                                </tr>
                            ) : filteredBills.length > 0 ? (
                                filteredBills.map((bill) => (
                                    <tr key={bill._id}>
                                        <td>{bill.customerName}</td>
                                        <td>{Number(bill.morningMilk || 0).toFixed(2)} L</td>
                                        <td>{Number(bill.eveningMilk || 0).toFixed(2)} L</td>
                                        <td>{Number(bill.totalMilk || 0).toFixed(2)} L</td>
                                        <td>₹ {Number(bill.totalAmount || 0).toFixed(2)}</td>
                                        <td>{bill.paymentStatus}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6">
                                        <div className="bills-empty">
                                            <div className="bills-empty-icon">
                                                <Calculator size={32} />
                                            </div>
                                            <h3>No Monthly Bills Found</h3>
                                            <p>
                                                No milk records found for {monthName} {year}.
                                            </p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Footer Summary */}
                <div className="bills-footer-summary">
                    <span>
                        Paid Amount: <strong>₹ {paidAmount.toFixed(2)}</strong>
                    </span>
                    <span>
                        Pending Amount: <strong>₹ {pendingAmount.toFixed(2)}</strong>
                    </span>
                </div>

            </div>
        </div>
    );
}

export default MonthlyBills;
