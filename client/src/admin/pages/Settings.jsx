
import { useState, useEffect } from "react";
import { useTheme } from "../../context/ThemeContext";

import {
    Settings as SettingsIcon,
    Milk,
    Sun,
    Moon,
    Save,
    RotateCcw,
    Info,
    Monitor
} from "lucide-react";

import API from "../../api/axios";
import "./Settings.css";

function Settings() {
    const { theme, updateTheme } = useTheme();

    const [morningRate, setMorningRate] = useState("");
    const [eveningRate, setEveningRate] = useState("");

    const [savedRates, setSavedRates] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [themeSaving, setThemeSaving] = useState(false);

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

    useEffect(() => {
        fetchRates();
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

    // Toggle Global Website Theme
    const handleThemeToggle = async () => {
        try {
            setThemeSaving(true);

            const newTheme = theme === "light" ? "dark" : "light";

            await updateTheme(newTheme);

            alert(
                `Website changed to ${newTheme === "dark" ? "Dark" : "Light"} Mode successfully!`
            );

        } catch (error) {
            console.error("Theme update error:", error);

            alert(
                error.response?.data?.message ||
                "Unable to update website theme."
            );
        } finally {
            setThemeSaving(false);
        }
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
                        Manage milk rates and website appearance.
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

            {/* WEBSITE APPEARANCE */}
            <div className="settings-card theme-settings-card">

                <div className="settings-card-heading">

                    <div className="settings-heading-icon">
                        <Monitor size={23} />
                    </div>

                    <div>
                        <h2>Website Appearance</h2>

                        <p>
                            Change the theme for the entire MilkCare website.
                        </p>
                    </div>

                </div>

                <div className="theme-toggle-row">

                    <div className="theme-mode-info">

                        <div className="theme-mode-icon">
                            {theme === "dark" ? (
                                <Moon size={23} />
                            ) : (
                                <Sun size={23} />
                            )}
                        </div>

                        <div>
                            <h3>
                                {theme === "dark" ? "Dark Mode" : "Light Mode"}
                            </h3>

                            <p>
                                {theme === "dark"
                                    ? "Dark appearance is currently active."
                                    : "Light appearance is currently active."}
                            </p>
                        </div>

                    </div>

                    <button
                        type="button"
                        className={`theme-toggle ${theme === "dark" ? "active" : ""}`}
                        onClick={handleThemeToggle}
                        disabled={themeSaving}
                        aria-label="Toggle website theme"
                    >
                        <span className="theme-toggle-knob">
                            {theme === "dark" ? (
                                <Moon size={15} />
                            ) : (
                                <Sun size={15} />
                            )}
                        </span>
                    </button>

                </div>

                <div className="theme-status">
                    <Info size={16} />

                    <span>
                        This setting applies to both Admin and Customer sides.
                    </span>
                </div>

                {themeSaving && (
                    <p className="theme-saving-text">
                        Updating website theme...
                    </p>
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

        </div>
    );
}

export default Settings;
