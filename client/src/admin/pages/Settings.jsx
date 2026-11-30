
import { useState, useEffect } from "react";

import {
    Settings as SettingsIcon,
    Milk,
    Sun,
    Moon,
    Save,
    RotateCcw,
    Info,
    Users,
    Trash2,
    Phone,
    Mail,
    MapPin,
    CalendarDays,
    RefreshCw
} from "lucide-react";

import API from "../../api/axios";
import "./Settings.css";

function Settings() {
    const [morningRate, setMorningRate] = useState("");
    const [eveningRate, setEveningRate] = useState("");

    const [savedRates, setSavedRates] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    // Customer Management States
    const [customers, setCustomers] = useState([]);
    const [customersLoading, setCustomersLoading] = useState(true);
    const [deletingCustomerId, setDeletingCustomerId] = useState(null);

    // Fetch Saved Milk Rates
    const fetchRates = async () => {
        try {
            setLoading(true);

            const response = await API.get("/milk-rates");

            const rates = response.data.rates;

            setSavedRates(rates);
            setMorningRate(String(rates.morningRate));
            setEveningRate(String(rates.eveningRate));

        } catch (error) {
            console.error("Fetch rates error:", error);

            alert(
                error.response?.data?.message ||
                "Unable to load milk rates."
            );
        } finally {
            setLoading(false);
        }
    };

    // Fetch All Registered Customers
    const fetchCustomers = async () => {
        try {
            setCustomersLoading(true);

            const response = await API.get("/admin/customers");

            setCustomers(response.data.customers || []);

        } catch (error) {
            console.error("Fetch customers error:", error);

            alert(
                error.response?.data?.message ||
                "Unable to load customers."
            );
        } finally {
            setCustomersLoading(false);
        }
    };

    useEffect(() => {
        fetchRates();
        fetchCustomers();
    }, []);

    // Save Updated Milk Rates
    const handleSave = async (e) => {
        e.preventDefault();

        if (
            morningRate === "" ||
            eveningRate === "" ||
            !Number.isFinite(Number(morningRate)) ||
            !Number.isFinite(Number(eveningRate)) ||
            Number(morningRate) <= 0 ||
            Number(eveningRate) <= 0
        ) {
            alert("Please enter valid milk rates.");
            return;
        }

        try {
            setSaving(true);

            const response = await API.put("/milk-rates/update", {
                morningRate: Number(morningRate),
                eveningRate: Number(eveningRate)
            });

            const updatedRates = response.data.rates;

            setSavedRates(updatedRates);
            setMorningRate(String(updatedRates.morningRate));
            setEveningRate(String(updatedRates.eveningRate));

            alert("Milk rates updated successfully!");

        } catch (error) {
            console.error("Update rates error:", error);

            alert(
                error.response?.data?.message ||
                "Failed to update milk rates."
            );
        } finally {
            setSaving(false);
        }
    };

    // Reset Form to Saved Rates
    const handleReset = () => {
        if (savedRates) {
            setMorningRate(String(savedRates.morningRate));
            setEveningRate(String(savedRates.eveningRate));
        }
    };

    // Permanently Delete Customer
    const handleDeleteCustomer = async (customer) => {
        const confirmed = window.confirm(
            `Are you sure you want to permanently delete ${customer.name}?\n\nTheir milk records, monthly bills and payment history will also be deleted. This action cannot be undone.`
        );

        if (!confirmed) {
            return;
        }

        try {
            setDeletingCustomerId(customer._id);

            const response = await API.delete(
                `/admin/customers/${customer._id}`
            );

            setCustomers((prevCustomers) =>
                prevCustomers.filter(
                    (item) => item._id !== customer._id
                )
            );

            alert(
                response.data.message ||
                "Customer deleted successfully."
            );

        } catch (error) {
            console.error("Delete customer error:", error);

            alert(
                error.response?.data?.message ||
                "Failed to delete customer."
            );
        } finally {
            setDeletingCustomerId(null);
        }
    };

    // Format Registration Date
    const formatDate = (date) => {
        if (!date) return "N/A";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };

    return (
        <div className="settings-page">

            {/* Page Header */}
            <div className="settings-header">
                <div>
                    <span className="settings-label">
                        MILKCARE ADMIN PANEL
                    </span>

                    <h1>Settings</h1>

                    <p>
                        Manage milk rates and registered customers.
                    </p>
                </div>

                <div className="settings-header-icon">
                    <SettingsIcon size={28} />
                </div>
            </div>

            {/* Milk Rate Information */}
            <div className="settings-info">
                <Info size={20} />

                <p>
                    Update morning and evening milk rates.
                    Updated rates will be saved in the database.
                </p>
            </div>

            {/* MILK RATE MANAGEMENT */}
            <div className="settings-card">

                <div className="settings-card-heading">

                    <div className="settings-heading-icon">
                        <Milk size={23} />
                    </div>

                    <div>
                        <h2>Milk Rate Management</h2>
                        <p>
                            Set the price per litre for milk collection.
                        </p>
                    </div>

                </div>

                {loading ? (
                    <p>Loading milk rates...</p>
                ) : (
                    <form onSubmit={handleSave}>

                        <div className="settings-rate-grid">

                            {/* Morning Rate */}
                            <div className="settings-rate-box">

                                <div className="settings-rate-title">

                                    <div className="rate-sun-icon">
                                        <Sun size={22} />
                                    </div>

                                    <div>
                                        <h3>Morning Milk Rate</h3>
                                        <span>Morning collection</span>
                                    </div>

                                </div>

                                <label htmlFor="morningRate">
                                    Rate per litre (₹)
                                </label>

                                <div className="settings-rate-input">
                                    <span>₹</span>

                                    <input
                                        id="morningRate"
                                        type="number"
                                        min="0.01"
                                        step="0.01"
                                        placeholder="Enter morning rate"
                                        value={morningRate}
                                        onChange={(e) =>
                                            setMorningRate(e.target.value)
                                        }
                                        required
                                    />
                                </div>

                            </div>

                            {/* Evening Rate */}
                            <div className="settings-rate-box">

                                <div className="settings-rate-title">

                                    <div className="rate-moon-icon">
                                        <Moon size={22} />
                                    </div>

                                    <div>
                                        <h3>Evening Milk Rate</h3>
                                        <span>Evening collection</span>
                                    </div>

                                </div>

                                <label htmlFor="eveningRate">
                                    Rate per litre (₹)
                                </label>

                                <div className="settings-rate-input">
                                    <span>₹</span>

                                    <input
                                        id="eveningRate"
                                        type="number"
                                        min="0.01"
                                        step="0.01"
                                        placeholder="Enter evening rate"
                                        value={eveningRate}
                                        onChange={(e) =>
                                            setEveningRate(e.target.value)
                                        }
                                        required
                                    />
                                </div>

                            </div>

                        </div>

                        <div className="settings-actions">

                            <button
                                type="button"
                                className="settings-reset-btn"
                                onClick={handleReset}
                                disabled={saving}
                            >
                                <RotateCcw size={17} />
                                Reset
                            </button>

                            <button
                                type="submit"
                                className="settings-save-btn"
                                disabled={saving}
                            >
                                <Save size={18} />
                                {saving ? "Saving..." : "Save Settings"}
                            </button>

                        </div>

                    </form>
                )}

            </div>

            {/* CURRENT SAVED RATES */}
            <div className="settings-card current-settings">

                <h2>Current Saved Rates</h2>

                <div className="current-rate-grid">

                    <div className="current-rate-item">
                        <Sun size={21} />

                        <div>
                            <span>Morning Rate</span>

                            <h3>
                                {savedRates
                                    ? `₹${savedRates.morningRate} / L`
                                    : "Not configured"}
                            </h3>
                        </div>
                    </div>

                    <div className="current-rate-item">
                        <Moon size={21} />

                        <div>
                            <span>Evening Rate</span>

                            <h3>
                                {savedRates
                                    ? `₹${savedRates.eveningRate} / L`
                                    : "Not configured"}
                            </h3>
                        </div>
                    </div>

                </div>

            </div>

            {/* CUSTOMER MANAGEMENT */}
            <div className="settings-card customer-management-card">

                <div className="settings-card-heading">

                    <div className="settings-heading-icon">
                        <Users size={23} />
                    </div>

                    <div>
                        <h2>Customer Management</h2>
                        <p>
                            View and manage all registered customers.
                        </p>
                    </div>

                    <button
                        type="button"
                        className="customer-refresh-btn"
                        onClick={fetchCustomers}
                        disabled={customersLoading}
                        title="Refresh customers"
                    >
                        <RefreshCw
                            size={18}
                            className={customersLoading ? "refresh-spinning" : ""}
                        />
                    </button>

                </div>

                {/* Customer Count */}
                <div className="customer-count">
                    <Users size={19} />
                    <span>
                        Total Registered Customers: <strong>{customers.length}</strong>
                    </span>
                </div>

                {/* Customer List */}
                {customersLoading ? (
                    <div className="customer-loading">
                        Loading customers...
                    </div>
                ) : customers.length === 0 ? (
                    <div className="customer-empty">
                        <Users size={35} />
                        <h3>No Customers Found</h3>
                        <p>Registered customers will appear here.</p>
                    </div>
                ) : (
                    <div className="customer-list">

                        {customers.map((customer) => (
                            <div
                                className="customer-item"
                                key={customer._id}
                            >

                                <div className="customer-details">

                                    <div className="customer-avatar">
                                        {customer.name
                                            ? customer.name.charAt(0).toUpperCase()
                                            : "C"}
                                    </div>

                                    <div className="customer-main-info">
                                        <h3>{customer.name}</h3>

                                        <span className="customer-status">
                                            {customer.status || "Registered"}
                                        </span>
                                    </div>

                                </div>

                                <div className="customer-contact-info">

                                    <p>
                                        <Mail size={16} />
                                        {customer.email || "No email"}
                                    </p>

                                    <p>
                                        <Phone size={16} />
                                        {customer.phone || "No phone"}
                                    </p>

                                    <p>
                                        <MapPin size={16} />
                                        {customer.address || "No address"}
                                    </p>

                                    <p>
                                        <CalendarDays size={16} />
                                        Registered: {formatDate(customer.createdAt)}
                                    </p>

                                </div>

                                <div className="customer-actions">

                                    <button
                                        type="button"
                                        className="customer-delete-btn"
                                        onClick={() =>
                                            handleDeleteCustomer(customer)
                                        }
                                        disabled={
                                            deletingCustomerId === customer._id
                                        }
                                    >
                                        <Trash2 size={17} />

                                        {deletingCustomerId === customer._id
                                            ? "Deleting..."
                                            : "Delete Customer"}
                                    </button>

                                </div>

                            </div>
                        ))}

                    </div>
                )}

            </div>

        </div>
    );
}

export default Settings;
