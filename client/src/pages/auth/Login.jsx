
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
import { useLanguage } from "../../context/LanguageContext";
import "./Login.css";

function Login() {
    const navigate = useNavigate();
    const { t } = useLanguage();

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
                setError(t("invalidUserRole"));
            }

        } catch (err) {
            setError(
                err.response?.data?.message ||
                t("loginFailed")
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
                        {t("smartMilkManagement")}
                    </p>

                    <h1>
                        {t("loginFreshMilk")}
                        <br />
                        <span>{t("betterManagement")}</span>
                    </h1>

                    <p className="welcome-description">
                        {t("loginWelcomeDescription")}
                    </p>

                    <div className="welcome-features">

                        <div className="welcome-feature">
                            <div className="feature-icon">
                                <Droplets size={19} />
                            </div>

                            <div>
                                <h3>{t("loginDailyRecords")}</h3>
                                <p>
                                    {t("loginDailyRecordsDesc")}
                                </p>
                            </div>
                        </div>

                        <div className="welcome-feature">
                            <div className="feature-icon">
                                <CalendarDays size={19} />
                            </div>

                            <div>
                                <h3>{t("loginMonthlyBills")}</h3>
                                <p>
                                    {t("loginMonthlyBillsDesc")}
                                </p>
                            </div>
                        </div>

                        <div className="welcome-feature">
                            <div className="feature-icon">
                                <ShieldCheck size={19} />
                            </div>

                            <div>
                                <h3>{t("loginSimpleSecure")}</h3>
                                <p>
                                    {t("loginSimpleSecureDesc")}
                                </p>
                            </div>
                        </div>

                    </div>

                    <p className="welcome-footer">
                        {t("loginWelcomeFooter")}
                    </p>

                </section>

                {/* Right Side Login Card */}
                <section className="login-card">

                    <div className="login-header">

                        <div className="login-logo">
                            <Milk size={30} />
                        </div>

                        <h1 className="login-heading">
                            {t("welcomeBack")}
                        </h1>

                        <p className="login-subheading">
                            {t("loginAccountDescription")}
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
                                {t("emailAddress")}
                            </label>

                            <div className="login-input-wrapper">
                                <Mail size={18} />

                                <input
                                    id="email"
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder={t("enterEmail")}
                                    className="login-input"
                                    autoComplete="email"
                                    required
                                />
                            </div>
                        </div>

                        <div className="login-field">
                            <label htmlFor="password">
                                {t("password")}
                            </label>

                            <div className="login-input-wrapper">
                                <Lock size={18} />

                                <input
                                    id="password"
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder={t("enterPassword")}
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

                            {loading
                                ? t("loggingIn")
                                : t("login")}
                        </button>

                    </form>

                    <p className="login-register">
                        {t("dontHaveAccount")}{" "}
                        <Link to="/register">
                            {t("registerHere")}
                        </Link>
                    </p>

                    <p className="login-footer">
                        {t("milkCareManagementSystem")}
                    </p>

                </section>

            </div>
        </div>
    );
}

export default Login;
