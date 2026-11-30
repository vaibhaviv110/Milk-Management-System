
import { useEffect, useState } from "react";

import {
    Users,
    Milk,
    IndianRupee,
    CreditCard,
    Clock,
    ArrowUpRight,
    Droplets,
    RefreshCw
} from "lucide-react";

import API from "../../api/axios";
import "./Dashboard.css";

function Dashboard() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch dashboard data from database
    const fetchDashboard = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await API.get("/admin/dashboard");

            setData(response.data.dashboard);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load dashboard data."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDashboard();
    }, []);

    const stats = data ? [
        {
            title: "Total Customers",
            value: data.totalCustomers,
            icon: <Users />,
            color: "blue",
            note: `${data.approvedCustomers} approved customers`
        },
        {
            title: "Today's Milk",
            value: `${Number(data.todayMilk || 0).toFixed(2)} L`,
            icon: <Milk />,
            color: "cyan",
            note: `${data.todayEntries || 0} milk entries`
        },
        {
            title: "Total Bill Amount",
            value: `₹ ${Number(data.totalBillAmount || 0).toFixed(2)}`,
            icon: <IndianRupee />,
            color: "purple",
            note: `${data.totalBills} generated bills`
        },
        {
            title: "Pending Payments",
            value: `₹ ${Number(data.pendingAmount || 0).toFixed(2)}`,
            icon: <CreditCard />,
            color: "orange",
            note: "Remaining bill amount"
        }
    ] : [];

    return (
        <div className="admin-dashboard">

            {/* Header */}
            <div className="dashboard-header">
                <div>
                    <span className="dashboard-tag">
                        MILKCARE ADMIN PANEL
                    </span>

                    <h1>Dashboard Overview</h1>

                    <p>
                        Welcome to MilkCare. Manage your milk business
                        from one place.
                    </p>
                </div>

                <div className="dashboard-date">
                    <Clock size={18} />
                    <span>
                        {new Date().toLocaleDateString("en-IN")}
                    </span>

                    <button
                        type="button"
                        onClick={fetchDashboard}
                        disabled={loading}
                        title="Refresh Dashboard"
                    >
                        <RefreshCw size={17} />
                    </button>
                </div>
            </div>

            {/* Loading */}
            {loading && (
                <div className="dashboard-welcome">
                    Loading dashboard data...
                </div>
            )}

            {/* Error */}
            {error && (
                <div className="dashboard-welcome">
                    <p>{error}</p>
                    <button onClick={fetchDashboard}>
                        Try Again
                    </button>
                </div>
            )}

            {/* Dashboard Data */}
            {data && !loading && (
                <>
                    {/* Statistics Cards */}
                    <div className="dashboard-stats">

                        {stats.map((item, index) => (
                            <div className="stat-card" key={index}>

                                <div className="stat-top">
                                    <div className={`stat-icon ${item.color}`}>
                                        {item.icon}
                                    </div>

                                    <ArrowUpRight
                                        size={20}
                                        className="stat-arrow"
                                    />
                                </div>

                                <h3>{item.title}</h3>

                                <h2>{item.value}</h2>

                                <p>{item.note}</p>

                            </div>
                        ))}

                    </div>

                    {/* Main Dashboard Content */}
                    <div className="dashboard-content">

                        <div className="dashboard-welcome">

                            <div className="welcome-icon">
                                <Droplets size={35} />
                            </div>

                            <div>
                                <h2>Welcome to MilkCare!</h2>

                                <p>
                                    Your dashboard is connected to the database.
                                    All displayed information comes from your
                                    actual customer and milk records.
                                </p>
                            </div>

                        </div>

                        {/* Quick Overview */}
                        <div className="overview-card">

                            <h2>Today's Milk Overview</h2>

                            <p className="overview-subtitle">
                                Today's total milk consumption
                            </p>

                            <div className="overview-grid">

                                <div className="overview-item">
                                    <span>Total Milk</span>
                                    <h3>
                                        {Number(data.todayMilk || 0).toFixed(2)} L
                                    </h3>
                                </div>

                                <div className="overview-item">
                                    <span>Today's Entries</span>
                                    <h3>{data.todayEntries || 0}</h3>
                                </div>

                                <div className="overview-item">
                                    <span>Today's Collection</span>
                                    <h3>
                                        ₹ {Number(data.todayCollection || 0).toFixed(2)}
                                    </h3>
                                </div>

                            </div>

                        </div>

                        {/* Customer Overview */}
                        <div className="overview-card">

                            <h2>Customer Overview</h2>

                            <p className="overview-subtitle">
                                Customer registration status
                            </p>

                            <div className="overview-grid">

                                <div className="overview-item">
                                    <span>Total Customers</span>
                                    <h3>{data.totalCustomers}</h3>
                                </div>

                                <div className="overview-item">
                                    <span>Approved Customers</span>
                                    <h3>{data.approvedCustomers}</h3>
                                </div>

                                <div className="overview-item">
                                    <span>Pending Customers</span>
                                    <h3>{data.pendingCustomers}</h3>
                                </div>

                            </div>

                        </div>

                        {/* Recent Entries */}
                        <div className="overview-card">

                            <h2>Recent Milk Entries</h2>

                            <p className="overview-subtitle">
                                Latest 5 customer records
                            </p>

                            {data.recentEntries?.length > 0 ? (
                                <div className="dashboard-recent-list">

                                    {data.recentEntries.map((record) => (
                                        <div
                                            className="dashboard-recent-item"
                                            key={record._id}
                                        >
                                            <div>
                                                <strong>
                                                    {record.customer?.name || "Customer"}
                                                </strong>

                                                <p>
                                                    {new Date(record.date).toLocaleDateString("en-IN")}
                                                </p>
                                            </div>

                                            <div>
                                                <strong>
                                                    {Number(record.totalMilk || 0).toFixed(2)} L
                                                </strong>

                                                <p>
                                                    ₹{Number(record.totalAmount || 0).toFixed(2)}
                                                </p>
                                            </div>
                                        </div>
                                    ))}

                                </div>
                            ) : (
                                <p>No milk entries available yet.</p>
                            )}

                        </div>

                    </div>
                </>
            )}

        </div>
    );
}

export default Dashboard;
