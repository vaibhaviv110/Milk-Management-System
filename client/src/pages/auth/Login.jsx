
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
    Milk,
    Mail,
    Lock,
    LogIn,
    Droplets,
    ShieldCheck,
    CalendarDays
} from "lucide-react";

import API from "../../api/axios";
import "./Login.css";

function Login() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            const response = await API.post("/auth/login", formData);

            const { token, user } = response.data;

            sessionStorage.setItem("token", token);
            sessionStorage.setItem("user", JSON.stringify(user));

            window.dispatchEvent(new Event("authChanged"));

            if (user.role === "admin") {
                navigate("/admin/dashboard");
            } else if (user.role === "customer") {
                navigate("/");
            } else {
                setError("Invalid user role.");
            }

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Login failed. Please check your details."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">

            {/* Background Video */}
            <video
                className="login-background-video"
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                aria-hidden="true"
            >
                <source
                    src="/videos/milk-bg.mp4"
                    type="video/mp4"
                />
                Your browser does not support the video tag.
            </video>

            {/* Transparent Overlay */}
            <div className="login-video-overlay"></div>

            {/* Main Content */}
            <div className="login-layout">

                {/* Left Side Content */}
                <section className="login-welcome">

                    <div className="welcome-brand">
                        <div className="welcome-brand-icon">
                            <Milk size={25} />
                        </div>
                        <span>MilkCare</span>
                    </div>

                    <p className="welcome-tagline">
                        SMART MILK MANAGEMENT SYSTEM
                    </p>

                    <h1>
                        Fresh Milk,
                        <br />
                        <span>Better Management.</span>
                    </h1>

                    <p className="welcome-description">
                        Manage your daily milk records, customer details,
                        milk collection and monthly bills easily with
                        MilkCare.
                    </p>

                    <div className="welcome-features">

                        <div className="welcome-feature">
                            <div className="feature-icon">
                                <Droplets size={19} />
                            </div>

                            <div>
                                <h3>Daily Milk Records</h3>
                                <p>
                                    Manage morning and evening entries.
                                </p>
                            </div>
                        </div>

                        <div className="welcome-feature">
                            <div className="feature-icon">
                                <CalendarDays size={19} />
                            </div>

                            <div>
                                <h3>Monthly Bill Management</h3>
                                <p>
                                    Track monthly milk quantity and bills.
                                </p>
                            </div>
                        </div>

                        <div className="welcome-feature">
                            <div className="feature-icon">
                                <ShieldCheck size={19} />
                            </div>

                            <div>
                                <h3>Simple & Secure</h3>
                                <p>
                                    Keep your milk records organized.
                                </p>
                            </div>
                        </div>

                    </div>

                    <p className="welcome-footer">
                        Smart Dairy Management • Made Simple
                    </p>

                </section>

                {/* Right Side Login Card */}
                <section className="login-card">

                    <div className="login-header">

                        <div className="login-logo">
                            <Milk size={30} />
                        </div>

                        <h1 className="login-heading">
                            Welcome Back!
                        </h1>

                        <p className="login-subheading">
                            Login to your MilkCare Account
                        </p>

                    </div>

                    {error && (
                        <div className="login-error" role="alert">
                            {error}
                        </div>
                    )}

                    <form
                        onSubmit={handleSubmit}
                        className="login-form"
                    >

                        <div className="login-field">
                            <label htmlFor="email">
                                Email Address
                            </label>

                            <div className="login-input-wrapper">
                                <Mail size={18} />

                                <input
                                    id="email"
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Enter your email"
                                    className="login-input"
                                    autoComplete="email"
                                    required
                                />
                            </div>
                        </div>

                        <div className="login-field">
                            <label htmlFor="password">
                                Password
                            </label>

                            <div className="login-input-wrapper">
                                <Lock size={18} />

                                <input
                                    id="password"
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Enter your password"
                                    className="login-input"
                                    autoComplete="current-password"
                                    required
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="login-button"
                        >
                            <LogIn size={18} />

                            {loading ? "Logging in..." : "Login"}
                        </button>

                    </form>

                    <p className="login-register">
                        Don't have an account?{" "}
                        <Link to="/register">
                            Register Here
                        </Link>
                    </p>

                    <p className="login-footer">
                        MilkCare - Milk Management System
                    </p>

                </section>

            </div>
        </div>
    );
}

export default Login;
