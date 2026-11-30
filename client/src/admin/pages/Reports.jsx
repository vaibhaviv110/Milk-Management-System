
import { useState } from "react";
import {
    ChartNoAxesCombined,
    Milk,
    IndianRupee,
    Users,
    CalendarDays,
    Download,
    Search,
    FileBarChart
} from "lucide-react";

import "./Reports.css";

function Reports() {
    const [reportType, setReportType] = useState("daily");
    const [selectedDate, setSelectedDate] = useState(
        new Date().toISOString().split("T")[0]
    );
    const [selectedMonth, setSelectedMonth] = useState(
        new Date().toISOString().slice(0, 7)
    );
    const [search, setSearch] = useState("");

    // Reports will be loaded from MongoDB after backend integration.
    const reportData = [];

    const filteredReports = reportData.filter((item) =>
        item.customerName?.toLowerCase().includes(search.toLowerCase())
    );

    const reportCards = [
        {
            title: "Total Milk",
            value: "-- L",
            icon: <Milk />,
            color: "blue"
        },
        {
            title: "Total Amount",
            value: "₹ --",
            icon: <IndianRupee />,
            color: "green"
        },
        {
            title: "Total Customers",
            value: "--",
            icon: <Users />,
            color: "purple"
        }
    ];

    const handleExport = () => {
        alert("Report export will work after backend integration.");
    };

    return (
        <div className="reports-page">

            {/* Header */}
            <div className="reports-header">
                <div>
                    <span className="reports-label">MILKCARE ADMIN PANEL</span>
                    <h1>Reports & Analytics</h1>
                    <p>View milk collection and customer reports.</p>
                </div>

                <button className="reports-export-btn" onClick={handleExport}>
                    <Download size={18} />
                    Export Report
                </button>
            </div>

            {/* Report Type */}
            <div className="report-filter-card">
                <div className="report-filter-title">
                    <FileBarChart size={21} />
                    <h2>Select Report</h2>
                </div>

                <div className="report-tabs">
                    <button
                        className={reportType === "daily" ? "report-tab active" : "report-tab"}
                        onClick={() => setReportType("daily")}
                    >
                        Daily Report
                    </button>

                    <button
                        className={reportType === "monthly" ? "report-tab active" : "report-tab"}
                        onClick={() => setReportType("monthly")}
                    >
                        Monthly Report
                    </button>

                    <button
                        className={reportType === "customer" ? "report-tab active" : "report-tab"}
                        onClick={() => setReportType("customer")}
                    >
                        Customer Report
                    </button>
                </div>

                <div className="report-date-filter">
                    {reportType === "daily" && (
                        <div className="report-input-group">
                            <label>Select Date</label>
                            <div className="report-input">
                                <CalendarDays size={18} />
                                <input
                                    type="date"
                                    value={selectedDate}
                                    onChange={(e) => setSelectedDate(e.target.value)}
                                />
                            </div>
                        </div>
                    )}

                    {reportType === "monthly" && (
                        <div className="report-input-group">
                            <label>Select Month</label>
                            <div className="report-input">
                                <CalendarDays size={18} />
                                <input
                                    type="month"
                                    value={selectedMonth}
                                    onChange={(e) => setSelectedMonth(e.target.value)}
                                />
                            </div>
                        </div>
                    )}

                    {reportType === "customer" && (
                        <div className="report-input-group customer-report-search">
                            <label>Search Customer</label>
                            <div className="report-input">
                                <Search size={18} />
                                <input
                                    type="text"
                                    placeholder="Enter customer name..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                />
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Summary Cards */}
            <div className="reports-summary">
                {reportCards.map((item, index) => (
                    <div className="reports-summary-card" key={index}>
                        <div className={`reports-icon ${item.color}`}>
                            {item.icon}
                        </div>

                        <div>
                            <p>{item.title}</p>
                            <h2>{item.value}</h2>
                        </div>
                    </div>
                ))}
            </div>

            {/* Report Table */}
            <div className="reports-table-card">
                <div className="reports-table-heading">
                    <div>
                        <h2>
                            {reportType === "daily"
                                ? "Daily Milk Report"
                                : reportType === "monthly"
                                    ? "Monthly Milk Report"
                                    : "Customer-wise Report"}
                        </h2>

                        <p>
                            {reportType === "daily"
                                ? `Selected date: ${selectedDate}`
                                : reportType === "monthly"
                                    ? `Selected month: ${selectedMonth}`
                                    : "Customer milk collection details"}
                        </p>
                    </div>

                    <ChartNoAxesCombined size={25} color="#2563eb" />
                </div>

                <div className="reports-table-wrapper">
                    <table className="reports-table">
                        <thead>
                            <tr>
                                <th>Customer Name</th>
                                <th>Morning Milk</th>
                                <th>Evening Milk</th>
                                <th>Total Milk</th>
                                <th>Total Amount</th>
                                <th>Status</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredReports.length > 0 ? (
                                filteredReports.map((item) => (
                                    <tr key={item._id}>
                                        <td>{item.customerName}</td>
                                        <td>{item.morningMilk} L</td>
                                        <td>{item.eveningMilk} L</td>
                                        <td>{item.totalMilk} L</td>
                                        <td>₹ {item.totalAmount}</td>
                                        <td>{item.status}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6">
                                        <div className="reports-empty">
                                            <div className="reports-empty-icon">
                                                <FileBarChart size={32} />
                                            </div>

                                            <h3>No Report Data Available</h3>

                                            <p>
                                                Report details will appear here
                                                after connecting the database.
                                            </p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

        </div>
    );
}

export default Reports;
