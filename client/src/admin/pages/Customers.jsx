
import { useState, useEffect } from "react";

import {
    Users,
    Clock3,
    CheckCircle2,
    XCircle,
    Search,
    UserRound,
    Droplets,
    IndianRupee,
    Clock,
    Trash2
} from "lucide-react";

import API from "../../api/axios";
import "./Customers.css";

function Customers() {
    const [customers, setCustomers] = useState([]);
    const [activeTab, setActiveTab] = useState("All");
    const [search, setSearch] = useState("");

    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState("");
    const [error, setError] = useState("");

    const milkRate = 80;

    // Fetch customers
    const fetchCustomers = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await API.get("/admin/customers");

            setCustomers(response.data.customers || []);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load customers."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCustomers();
    }, []);

    // Approve or Reject customer
    const updateCustomerStatus = async (id, status) => {
        try {
            setActionLoading(id);
            setError("");

            await API.put(`/admin/customers/${id}/${status}`);

            await fetchCustomers();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to update customer status."
            );
        } finally {
            setActionLoading("");
        }
    };

    // Permanently Delete Customer
    const deleteCustomer = async (id, name) => {
        const confirmed = window.confirm(
            `Are you sure you want to permanently delete ${name}?\n\nAll related milk records, monthly bills and payment history will also be deleted.`
        );

        if (!confirmed) return;

        try {
            setActionLoading(id);
            setError("");

            await API.delete(`/admin/customers/${id}`);

            setCustomers((prevCustomers) =>
                prevCustomers.filter(
                    (customer) => customer._id !== id
                )
            );

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to delete customer."
            );
        } finally {
            setActionLoading("");
        }
    };

    const tabs = ["All", "Pending", "Approved", "Rejected"];

    // Search and filter
    const filteredCustomers = customers.filter((customer) => {
        const matchesTab =
            activeTab === "All" ||
            customer.status === activeTab.toLowerCase();

        const matchesSearch =
            customer.name?.toLowerCase().includes(search.toLowerCase()) ||
            customer.email?.toLowerCase().includes(search.toLowerCase());

        return matchesTab && matchesSearch;
    });

    // Statistics
    const totalCustomers = customers.length;

    const pendingCustomers = customers.filter(
        (customer) => customer.status === "pending"
    ).length;

    const approvedCustomers = customers.filter(
        (customer) => customer.status === "approved"
    ).length;

    const rejectedCustomers = customers.filter(
        (customer) => customer.status === "rejected"
    ).length;

    const stats = [
        {
            title: "Total Customers",
            value: totalCustomers,
            icon: <Users />,
            color: "blue"
        },
        {
            title: "Pending Requests",
            value: pendingCustomers,
            icon: <Clock3 />,
            color: "orange"
        },
        {
            title: "Approved Customers",
            value: approvedCustomers,
            icon: <CheckCircle2 />,
            color: "green"
        },
        {
            title: "Rejected Requests",
            value: rejectedCustomers,
            icon: <XCircle />,
            color: "red"
        }
    ];

    // Format registration date
    const formatDate = (date) => {
        if (!date) return "--";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };

    // Calculate daily milk price
    const getDailyPrice = (quantity) => {
        if (quantity === undefined || quantity === null) {
            return null;
        }

        return Number(quantity) * milkRate;
    };

    return (
        <div className="customers-page">

            {/* Page Header */}
            <div className="customers-header">
                <div>
                    <span className="customers-tag">MILKCARE ADMIN</span>
                    <h1>Customer Management</h1>
                    <p>Manage customer registrations and accounts.</p>
                </div>

                <div className="customers-date">
                    {new Date().toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "long",
                        year: "numeric"
                    })}
                </div>
            </div>

            {/* Error Message */}
            {error && (
                <div className="customer-error">
                    {error}
                </div>
            )}

            {/* Statistics */}
            <div className="customer-stats">
                {stats.map((item, index) => (
                    <div className="customer-stat-card" key={index}>
                        <div className={`customer-stat-icon ${item.color}`}>
                            {item.icon}
                        </div>

                        <div>
                            <p>{item.title}</p>
                            <h2>{loading ? "--" : item.value}</h2>
                        </div>
                    </div>
                ))}
            </div>

            {/* Customer Table */}
            <div className="customer-table-card">

                <div className="customer-table-heading">
                    <div>
                        <h2>Customer Requests</h2>
                        <p>Review and manage customer registrations</p>
                    </div>

                    <div className="customer-total">
                        <Users size={17} />
                        {loading ? "--" : filteredCustomers.length} Customers
                    </div>
                </div>

                {/* Tabs and Search */}
                <div className="customer-toolbar">

                    <div className="customer-tabs">
                        {tabs.map((tab) => (
                            <button
                                key={tab}
                                className={activeTab === tab ? "selected" : ""}
                                onClick={() => setActiveTab(tab)}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    <div className="customer-search">
                        <Search size={18} />

                        <input
                            type="text"
                            placeholder="Search customer..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>

                {/* Table */}
                <div className="customer-table-wrapper">
                    <table className="customer-table">

                        <thead>
                            <tr>
                                <th>Customer</th>
                                <th>Email</th>
                                <th>Phone</th>
                                <th>Daily Milk</th>
                                <th>Daily Price</th>
                                <th>Delivery Time</th>
                                <th>Registration Date</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan="9">
                                        <div className="customer-empty">
                                            Loading customers...
                                        </div>
                                    </td>
                                </tr>
                            ) : filteredCustomers.length > 0 ? (
                                filteredCustomers.map((customer) => (
                                    <tr key={customer._id}>

                                        <td>{customer.name}</td>

                                        <td>{customer.email}</td>

                                        <td>{customer.phone}</td>

                                        <td>
                                            <span className="customer-milk-info">
                                                <Droplets size={16} />
                                                {customer.dailyMilkQuantity !== undefined &&
                                                    customer.dailyMilkQuantity !== null
                                                    ? `${customer.dailyMilkQuantity} L`
                                                    : "--"}
                                            </span>
                                        </td>

                                        <td>
                                            <span className="customer-price-info">
                                                <IndianRupee size={15} />
                                                {getDailyPrice(customer.dailyMilkQuantity) !== null
                                                    ? getDailyPrice(customer.dailyMilkQuantity)
                                                    : "--"}
                                            </span>
                                        </td>

                                        <td>
                                            <span className="customer-delivery-info">
                                                <Clock size={15} />
                                                {customer.deliveryTime === "Both"
                                                    ? "Morning & Evening"
                                                    : customer.deliveryTime || "--"}
                                            </span>
                                        </td>

                                        <td>{formatDate(customer.createdAt)}</td>

                                        <td>
                                            <span className={`customer-status ${customer.status}`}>
                                                {customer.status}
                                            </span>
                                        </td>

                                        {/* Action Buttons */}
                                        <td>
                                            <div className="customer-actions">

                                                {customer.status === "pending" && (
                                                    <>
                                                        <button
                                                            className="approve-btn"
                                                            disabled={actionLoading === customer._id}
                                                            onClick={() =>
                                                                updateCustomerStatus(
                                                                    customer._id,
                                                                    "approve"
                                                                )
                                                            }
                                                        >
                                                            {actionLoading === customer._id
                                                                ? "Please wait..."
                                                                : "Approve"}
                                                        </button>

                                                        <button
                                                            className="reject-btn"
                                                            disabled={actionLoading === customer._id}
                                                            onClick={() =>
                                                                updateCustomerStatus(
                                                                    customer._id,
                                                                    "reject"
                                                                )
                                                            }
                                                        >
                                                            Reject
                                                        </button>
                                                    </>
                                                )}

                                                <button
                                                    className="delete-customer-btn"
                                                    disabled={actionLoading === customer._id}
                                                    onClick={() =>
                                                        deleteCustomer(
                                                            customer._id,
                                                            customer.name
                                                        )
                                                    }
                                                    title="Delete Customer"
                                                >
                                                    <Trash2 size={15} />
                                                    {actionLoading === customer._id
                                                        ? "Please wait..."
                                                        : "Delete"}
                                                </button>

                                            </div>
                                        </td>

                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="9">
                                        <div className="customer-empty">

                                            <div className="empty-icon">
                                                <UserRound size={32} />
                                            </div>

                                            <h3>No Customer Requests Found</h3>

                                            <p>
                                                New customer registrations will
                                                appear here when customers register.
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

export default Customers;
