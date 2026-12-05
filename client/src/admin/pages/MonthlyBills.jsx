
import { useState, useEffect, useMemo } from "react";

import {
    Calculator,
    CalendarDays,
    Users,
    IndianRupee,
    Droplets,
    Search,
    Download,
    Eye,
    ArrowLeft
} from "lucide-react";

import API from "../../api/axios";
import "./MonthlyBills.css";

// =====================================
// FORMAT RECORDS
// =====================================

const formatRecords = (records) => {
    return records.map((record) => {
        const morningQty =
            record.morningStatus === "Taken"
                ? Number(record.morningQty ?? record.morningMilk ?? 0)
                : 0;

        const eveningQty =
            record.eveningStatus === "Taken"
                ? Number(record.eveningQty ?? record.eveningMilk ?? 0)
                : 0;

        const morningAmount =
            record.morningStatus === "Taken"
                ? Number(record.morningAmount || 0)
                : 0;

        const eveningAmount =
            record.eveningStatus === "Taken"
                ? Number(record.eveningAmount || 0)
                : 0;

        return {
            ...record,
            morningQty,
            eveningQty,
            morningAmount,
            eveningAmount,
            totalMilk: morningQty + eveningQty,
            totalAmount: morningAmount + eveningAmount
        };
    });
};

function MonthlyBills() {
    const today = new Date();

    const [month, setMonth] = useState(
        String(today.getMonth() + 1).padStart(2, "0")
    );

    const [year, setYear] = useState(String(today.getFullYear()));

    const [search, setSearch] = useState("");

    const [dailyRecords, setDailyRecords] = useState([]);

    const [selectedCustomer, setSelectedCustomer] = useState(null);
    const [customerRecords, setCustomerRecords] = useState([]);

    const [customerLoading, setCustomerLoading] = useState(false);

    const [summary, setSummary] = useState({
        totalCustomers: 0,
        totalMilk: 0,
        totalCollection: 0,
        paidAmount: 0,
        pendingAmount: 0
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // =====================================
    // MONTH NAME
    // =====================================

    const monthName = new Date(
        Number(year),
        Number(month) - 1
    ).toLocaleString("en-IN", {
        month: "long"
    });

    // =====================================
    // FETCH ALL DAILY RECORDS
    // =====================================

    useEffect(() => {
        let isMounted = true;

        const fetchDailyRecords = async () => {
            try {
                setLoading(true);
                setError("");

                setSelectedCustomer(null);
                setCustomerRecords([]);

                const response = await API.get(
                    `/admin/monthly-bills?month=${Number(month)}&year=${Number(year)}`
                );

                if (!isMounted) return;

                if (response.data.success) {
                    const records = formatRecords(
                        response.data.records ||
                        response.data.bills ||
                        []
                    );

                    setDailyRecords(records);

                    const calculatedMilk = records.reduce(
                        (sum, record) => sum + record.totalMilk,
                        0
                    );

                    const calculatedAmount = records.reduce(
                        (sum, record) => sum + record.totalAmount,
                        0
                    );

                    const calculatedCustomers = new Set(
                        records.map(record =>
                            record.customerId || record.customer?._id
                        ).filter(Boolean)
                    ).size;

                    const paid = Number(
                        response.data.summary?.paidAmount || 0
                    );

                    setSummary({
                        totalCustomers: Number(
                            response.data.summary?.totalCustomers ??
                            calculatedCustomers
                        ),

                        totalMilk: Number(
                            response.data.summary?.totalMilk ??
                            calculatedMilk
                        ),

                        totalCollection: Number(
                            response.data.summary?.totalCollection ??
                            calculatedAmount
                        ),

                        paidAmount: paid,

                        pendingAmount: Number(
                            response.data.summary?.pendingAmount ??
                            Math.max(0, calculatedAmount - paid)
                        )
                    });
                } else {
                    setDailyRecords([]);
                    setError("Unable to load daily records.");
                }

            } catch (err) {
                if (!isMounted) return;

                console.error("Monthly Bills Error:", err);

                setDailyRecords([]);

                setSummary({
                    totalCustomers: 0,
                    totalMilk: 0,
                    totalCollection: 0,
                    paidAmount: 0,
                    pendingAmount: 0
                });

                setError(
                    err.response?.data?.message ||
                    "Failed to load daily records."
                );

            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        fetchDailyRecords();

        return () => {
            isMounted = false;
        };
    }, [month, year]);

    // =====================================
    // GROUP RECORDS CUSTOMER-WISE
    // =====================================

    const customerList = useMemo(() => {
        const customerMap = new Map();

        dailyRecords.forEach((record) => {
            const customerId =
                record.customerId ||
                record.customer?._id;

            if (!customerId) return;

            if (!customerMap.has(customerId)) {
                customerMap.set(customerId, {
                    customerId,
                    customerName:
                        record.customerName ||
                        record.customer?.name ||
                        "Unknown Customer",
                    records: [],
                    totalMilk: 0,
                    totalAmount: 0,
                    paymentStatus: record.paymentStatus || "Pending"
                });
            }

            const customer = customerMap.get(customerId);

            customer.records.push(record);
            customer.totalMilk += Number(record.totalMilk || 0);
            customer.totalAmount += Number(record.totalAmount || 0);

            if (record.paymentStatus) {
                customer.paymentStatus = record.paymentStatus;
            }
        });

        return Array.from(customerMap.values()).sort((a, b) =>
            a.customerName.localeCompare(b.customerName)
        );
    }, [dailyRecords]);

    // =====================================
    // SEARCH CUSTOMER
    // =====================================

    const filteredCustomers = customerList.filter(customer =>
        customer.customerName
            .toLowerCase()
            .includes(search.trim().toLowerCase())
    );

    // =====================================
    // FETCH PARTICULAR CUSTOMER RECORDS
    // =====================================

    const handleViewDailyRecord = async (customer) => {
        try {
            setSelectedCustomer(customer);
            setCustomerRecords([]);
            setCustomerLoading(true);
            setError("");

            const response = await API.get(
                `/admin/monthly-bills?month=${Number(month)}&year=${Number(year)}&customer=${customer.customerId}`
            );

            if (response.data.success) {
                const records = formatRecords(
                    response.data.records ||
                    response.data.bills ||
                    []
                );

                setCustomerRecords(
                    records.sort(
                        (a, b) => new Date(a.date) - new Date(b.date)
                    )
                );
            } else {
                setCustomerRecords([]);
                setError("Unable to load this customer's records.");
            }

        } catch (err) {
            console.error("Customer Daily Records Error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to load this customer's daily records."
            );

        } finally {
            setCustomerLoading(false);
        }
    };

    // =====================================
    // FORMAT DATE
    // =====================================

    const formatDate = (date) => {
        if (!date) return "-";

        const parsedDate = new Date(date);

        if (isNaN(parsedDate.getTime())) return "-";

        return parsedDate.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            timeZone: "UTC"
        });
    };

    // =====================================
    // FORMAT AMOUNT
    // =====================================

    const formatAmount = (amount) => {
        return `₹${Number(amount || 0).toFixed(2)}`;
    };

    // =====================================
    // TRANSLATE / DISPLAY STATUS
    // =====================================

    const displayStatus = (status) => {
        if (status === "Taken") return "Taken";
        if (status === "Not Taken") return "Not Taken";
        return "No Entry";
    };

    // =====================================
    // CUSTOMER MONTHLY TOTALS
    // =====================================

    const customerTotals = useMemo(() => {
        return customerRecords.reduce(
            (total, record) => {
                total.morningQty += Number(record.morningQty || 0);
                total.eveningQty += Number(record.eveningQty || 0);
                total.morningAmount += Number(record.morningAmount || 0);
                total.eveningAmount += Number(record.eveningAmount || 0);
                total.totalMilk += Number(record.totalMilk || 0);
                total.totalAmount += Number(record.totalAmount || 0);

                return total;
            },
            {
                morningQty: 0,
                eveningQty: 0,
                morningAmount: 0,
                eveningAmount: 0,
                totalMilk: 0,
                totalAmount: 0
            }
        );
    }, [customerRecords]);

    // =====================================
    // SUMMARY
    // =====================================

    const totalMilk = Number(summary.totalMilk || 0);
    const totalAmount = Number(summary.totalCollection || 0);
    const paidAmount = Number(summary.paidAmount || 0);
    const pendingAmount = Number(summary.pendingAmount || 0);

    // =====================================
    // EXPORT CSV
    // =====================================

    const handleDownload = () => {
        const recordsToExport = selectedCustomer
            ? customerRecords
            : dailyRecords;

        if (recordsToExport.length === 0) {
            alert("No daily records available to export.");
            return;
        }

        const headers = [
            "Date",
            "Customer",
            "Morning Status",
            "Morning Milk (L)",
            "Morning Amount",
            "Evening Status",
            "Evening Milk (L)",
            "Evening Amount",
            "Total Milk (L)",
            "Bill Amount"
        ];

        const rows = recordsToExport.map(record => [
            formatDate(record.date),
            record.customerName || record.customer?.name || "-",
            record.morningStatus || "No Entry",
            record.morningQty,
            record.morningAmount,
            record.eveningStatus || "No Entry",
            record.eveningQty,
            record.eveningAmount,
            record.totalMilk,
            record.totalAmount
        ]);

        const csvContent = [headers, ...rows]
            .map(row =>
                row.map(value =>
                    `"${String(value ?? "").replace(/"/g, '""')}"`
                ).join(",")
            )
            .join("\n");

        const blob = new Blob(
            ["\uFEFF" + csvContent],
            { type: "text/csv;charset=utf-8;" }
        );

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;

        link.download = selectedCustomer
            ? `${selectedCustomer.customerName}-Daily-Records-${monthName}-${year}.csv`
            : `Daily-Milk-Records-${monthName}-${year}.csv`;

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        URL.revokeObjectURL(url);
    };

    // =====================================
    // MAIN UI
    // =====================================

    return (
        <div className="monthly-bills-page">

            <div className="bills-header">
                <div>
                    <span className="bills-tag">MILKCARE ADMIN</span>

                    <h1>Monthly Bills</h1>

                    <p>
                        View customer-wise monthly milk records and bills.
                    </p>
                </div>

                <div className="bills-month-label">
                    <CalendarDays size={19} />
                    {monthName} {year}
                </div>
            </div>

            {/* MONTH FILTER */}

            <div className="bills-filter-card">

                <div className="bills-filter-title">
                    <CalendarDays size={21} />

                    <div>
                        <h3>Select Billing Period</h3>
                        <p>Choose month and year to view customer records</p>
                    </div>
                </div>

                <div className="bills-filter-fields">

                    <div>
                        <label>Month</label>

                        <select
                            value={month}
                            onChange={e => setMonth(e.target.value)}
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
                            onChange={e => setYear(e.target.value)}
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

            {/* SUMMARY CARDS */}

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
                        <h2>{formatAmount(totalAmount)}</h2>
                    </div>
                </div>

                <div className="bill-stat-card">
                    <div className="bill-stat-icon orange">
                        <Calculator />
                    </div>

                    <div>
                        <p>Pending Amount</p>
                        <h2>{formatAmount(pendingAmount)}</h2>
                    </div>
                </div>

            </div>

            {/* CUSTOMER LIST / DAILY RECORDS */}

            <div className="bills-table-card">

                <div className="bills-table-heading">

                    <div>
                        {selectedCustomer ? (
                            <>
                                <h2>
                                    {selectedCustomer.customerName} - Daily Records
                                </h2>

                                <p>
                                    Daily milk details for {monthName} {year}
                                </p>
                            </>
                        ) : (
                            <>
                                <h2>Customer Monthly Records</h2>

                                <p>
                                    Each customer is displayed only once
                                </p>
                            </>
                        )}
                    </div>

                    <div style={{
                        display: "flex",
                        gap: "10px",
                        flexWrap: "wrap"
                    }}>

                        {selectedCustomer && (
                            <button
                                className="bill-export-btn"
                                onClick={() => {
                                    setSelectedCustomer(null);
                                    setCustomerRecords([]);
                                    setError("");
                                }}
                            >
                                <ArrowLeft size={17} />
                                Back to Customers
                            </button>
                        )}

                        <button
                            className="bill-export-btn"
                            onClick={handleDownload}
                            disabled={
                                loading ||
                                customerLoading ||
                                (selectedCustomer
                                    ? customerRecords.length === 0
                                    : dailyRecords.length === 0)
                            }
                        >
                            <Download size={17} />
                            Export Records
                        </button>

                    </div>
                </div>

                {/* SEARCH */}

                {!selectedCustomer && (
                    <div className="bills-search">
                        <Search size={18} />

                        <input
                            type="text"
                            placeholder="Search customer..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />
                    </div>
                )}

                {/* CUSTOMER LIST TABLE */}

                {!selectedCustomer && (
                    <div className="bills-table-wrapper">

                        <table className="bills-table">

                            <thead>
                                <tr>
                                    <th>Customer</th>
                                    <th>Total Milk</th>
                                    <th>Total Amount</th>
                                    <th>Payment Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>

                                {loading ? (
                                    <tr>
                                        <td colSpan="5">
                                            <div className="bills-empty">
                                                <h3>Loading Customers...</h3>
                                                <p>Please wait.</p>
                                            </div>
                                        </td>
                                    </tr>
                                ) : error ? (
                                    <tr>
                                        <td colSpan="5">
                                            <div className="bills-empty">
                                                <h3>Something Went Wrong</h3>
                                                <p>{error}</p>
                                            </div>
                                        </td>
                                    </tr>
                                ) : filteredCustomers.length > 0 ? (
                                    filteredCustomers.map(customer => (
                                        <tr key={customer.customerId}>

                                            <td>
                                                <strong>
                                                    {customer.customerName}
                                                </strong>
                                            </td>

                                            <td>
                                                {customer.totalMilk.toFixed(2)} L
                                            </td>

                                            <td>
                                                {formatAmount(customer.totalAmount)}
                                            </td>

                                            <td>
                                                {customer.paymentStatus}
                                            </td>

                                            <td>
                                                <button
                                                    type="button"
                                                    className="bill-export-btn"
                                                    onClick={() =>
                                                        handleViewDailyRecord(customer)
                                                    }
                                                >
                                                    <Eye size={16} />
                                                    View Daily Record
                                                </button>
                                            </td>

                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="5">
                                            <div className="bills-empty">

                                                <div className="bills-empty-icon">
                                                    <Users size={32} />
                                                </div>

                                                <h3>No Customers Found</h3>

                                                <p>
                                                    No customer records found
                                                    for {monthName} {year}.
                                                </p>

                                            </div>
                                        </td>
                                    </tr>
                                )}

                            </tbody>
                        </table>
                    </div>
                )}

                {/* SELECTED CUSTOMER DAILY RECORDS */}

                {selectedCustomer && (
                    <>

                        <div className="bills-stats">

                            <div className="bill-stat-card">
                                <div className="bill-stat-icon purple">
                                    <Droplets />
                                </div>

                                <div>
                                    <p>Total Milk</p>
                                    <h2>
                                        {customerTotals.totalMilk.toFixed(2)} L
                                    </h2>
                                </div>
                            </div>

                            <div className="bill-stat-card">
                                <div className="bill-stat-icon green">
                                    <IndianRupee />
                                </div>

                                <div>
                                    <p>Total Bill Amount</p>
                                    <h2>
                                        {formatAmount(customerTotals.totalAmount)}
                                    </h2>
                                </div>
                            </div>

                            <div className="bill-stat-card">
                                <div className="bill-stat-icon blue">
                                    <CalendarDays />
                                </div>

                                <div>
                                    <p>Total Entries</p>
                                    <h2>{customerRecords.length}</h2>
                                </div>
                            </div>

                        </div>

                        <div className="bills-table-wrapper">

                            <table className="bills-table">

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

                                    {customerLoading ? (
                                        <tr>
                                            <td colSpan="7">
                                                <div className="bills-empty">
                                                    <h3>Loading Daily Records...</h3>
                                                    <p>Please wait.</p>
                                                </div>
                                            </td>
                                        </tr>
                                    ) : error ? (
                                        <tr>
                                            <td colSpan="7">
                                                <div className="bills-empty">
                                                    <h3>Unable to Load Records</h3>
                                                    <p>{error}</p>
                                                </div>
                                            </td>
                                        </tr>
                                    ) : customerRecords.length > 0 ? (
                                        <>
                                            {customerRecords.map(record => (
                                                <tr key={record._id}>

                                                    <td>
                                                        {formatDate(record.date)}
                                                    </td>

                                                    <td>
                                                        {displayStatus(record.morningStatus)}
                                                    </td>

                                                    <td>
                                                        {Number(record.morningQty || 0).toFixed(2)} L
                                                    </td>

                                                    <td>
                                                        {displayStatus(record.eveningStatus)}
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

                                            {/* MONTHLY TOTAL ROW */}

                                            <tr className="monthly-total-row">

                                                <td>
                                                    <strong>Monthly Total</strong>
                                                </td>

                                                <td>-</td>

                                                <td>
                                                    <strong>
                                                        {customerTotals.morningQty.toFixed(2)} L
                                                    </strong>
                                                </td>

                                                <td>-</td>

                                                <td>
                                                    <strong>
                                                        {customerTotals.eveningQty.toFixed(2)} L
                                                    </strong>
                                                </td>

                                                <td>
                                                    <strong>
                                                        {customerTotals.totalMilk.toFixed(2)} L
                                                    </strong>
                                                </td>

                                                <td>
                                                    <strong>
                                                        {formatAmount(customerTotals.totalAmount)}
                                                    </strong>
                                                </td>

                                            </tr>
                                        </>
                                    ) : (
                                        <tr>
                                            <td colSpan="7">
                                                <div className="bills-empty">

                                                    <div className="bills-empty-icon">
                                                        <Calculator size={32} />
                                                    </div>

                                                    <h3>No Daily Records Found</h3>

                                                    <p>
                                                        No daily records found
                                                        for this customer in
                                                        {` ${monthName} ${year}`}.
                                                    </p>

                                                </div>
                                            </td>
                                        </tr>
                                    )}

                                </tbody>
                            </table>
                        </div>

                    </>
                )}

                {/* FOOTER */}

                {!selectedCustomer && (
                    <div className="bills-footer-summary">

                        <span>
                            Paid Amount:{" "}
                            <strong>{formatAmount(paidAmount)}</strong>
                        </span>

                        <span>
                            Pending Amount:{" "}
                            <strong>{formatAmount(pendingAmount)}</strong>
                        </span>

                    </div>
                )}

            </div>
        </div>
    );
}

export default MonthlyBills;
