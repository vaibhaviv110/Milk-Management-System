
import { useState } from "react";
import { Link } from "react-router-dom";
import {
    Milk,
    User,
    Mail,
    Phone,
    MapPin,
    Lock,
    Clock,
    Droplets,
    IndianRupee
} from "lucide-react";

import API from "../../api/axios";
import { useLanguage } from "../../context/LanguageContext";
import "./Register.css";

function Register() {

    const { t } = useLanguage();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        address: "",
        password: "",
        dailyMilkQuantity: "1",
        deliveryTime: "Morning"
    });

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const milkRate = 80;

    const dailyPrice =
        Number(formData.dailyMilkQuantity) * milkRate;

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");

        if (formData.password.length < 6) {
            setError(t("passwordMinLength"));
            return;
        }

        try {
            setLoading(true);

            const response = await API.post("/auth/register", {
                name: formData.name,
                email: formData.email,
                phone: formData.phone,
                address: formData.address,
                password: formData.password,
                dailyMilkQuantity: Number(formData.dailyMilkQuantity),
                deliveryTime: formData.deliveryTime
            });

            setMessage(
                response.data.message ||
                t("registrationSuccess")
            );

            setFormData({
                name: "",
                email: "",
                phone: "",
                address: "",
                password: "",
                dailyMilkQuantity: "1",
                deliveryTime: "Morning"
            });

        } catch (err) {
            setError(
                err.response?.data?.message ||
                t("registrationFailed")
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="register-page">

            <div className="register-card">

                {/* Heading */}
                <div className="register-header text-center">

                    <div className="register-icon">
                        <Milk size={38} />
                    </div>

                    <h1>{t("createAccount")}</h1>

                    <p>
                        {t("registerDescription")}
                    </p>

                </div>

                {/* Success Message */}
                {message && (
                    <div className="register-success">
                        {message}
                    </div>
                )}

                {/* Error Message */}
                {error && (
                    <div className="register-error">
                        {error}
                    </div>
                )}

                {/* Registration Form */}
                <form onSubmit={handleSubmit} className="register-form">

                    {/* Full Name */}
                    <div className="register-field">
                        <label>{t("fullName")}</label>

                        <div className="input-box">
                            <User size={20} />

                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder={t("enterFullName")}
                                autoComplete="name"
                                required
                            />
                        </div>
                    </div>

                    {/* Email */}
                    <div className="register-field">
                        <label>{t("emailAddress")}</label>

                        <div className="input-box">
                            <Mail size={20} />

                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder={t("enterEmail")}
                                autoComplete="email"
                                required
                            />
                        </div>
                    </div>

                    {/* Phone */}
                    <div className="register-field">
                        <label>{t("mobileNumber")}</label>

                        <div className="input-box">
                            <Phone size={20} />

                            <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder={t("enterMobileNumber")}
                                autoComplete="tel"
                                required
                            />
                        </div>
                    </div>

                    {/* Address */}
                    <div className="register-field">
                        <label>{t("address")}</label>

                        <div className="input-box">
                            <MapPin size={20} />

                            <input
                                type="text"
                                name="address"
                                value={formData.address}
                                onChange={handleChange}
                                placeholder={t("enterAddress")}
                                autoComplete="street-address"
                                required
                            />
                        </div>
                    </div>

                    {/* Daily Milk Quantity */}
                    <div className="register-field">
                        <label>{t("dailyMilkQuantity")}</label>

                        <div className="input-box">
                            <Droplets size={20} />

                            <select
                                name="dailyMilkQuantity"
                                value={formData.dailyMilkQuantity}
                                onChange={handleChange}
                                required
                            >
                                <option value="0.25">{t("250ML")}</option>
                                <option value="0.5">{t("500ML")}</option>
                                <option value="0.75">{t("750ML")}</option>
                                <option value="1">{t("1Litre")}</option>
                                <option value="1.5">{t("1_5Litre")}</option>
                                <option value="2">{t("2Litre")}</option>
                                <option value="2.5">{t("2_5Litre")}</option>
                                <option value="3">{t("3Litre")}</option>
                            </select>
                        </div>
                    </div>

                    {/* Delivery Time */}
                    <div className="register-field">
                        <label>{t("milkDeliveryTime")}</label>

                        <div className="input-box">
                            <Clock size={20} />

                            <select
                                name="deliveryTime"
                                value={formData.deliveryTime}
                                onChange={handleChange}
                                required
                            >
                                <option value="Morning">
                                    {t("morning")}
                                </option>

                                <option value="Evening">
                                    {t("evening")}
                                </option>

                                <option value="Both">
                                    {t("morningEvening")}
                                </option>
                            </select>
                        </div>
                    </div>

                    {/* Daily Price */}
                    <div className="register-field">
                        <label>{t("estimatedDailyMilkPrice")}</label>

                        <div className="input-box">
                            <IndianRupee size={20} />

                            <input
                                type="text"
                                value={`₹${dailyPrice}`}
                                readOnly
                            />
                        </div>

                        <small>
                            ₹80 {t("perLitre")} × {formData.dailyMilkQuantity} {t("litre")}
                        </small>
                    </div>

                    {/* Password */}
                    <div className="register-field">
                        <label>{t("password")}</label>

                        <div className="input-box">
                            <Lock size={20} />

                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder={t("createPassword")}
                                autoComplete="new-password"
                                minLength={6}
                                required
                            />
                        </div>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="register-submit"
                    >
                        {loading
                            ? t("creatingAccount")
                            : t("createAccount")}
                    </button>

                </form>

                {/* Login Link */}
                <p className="register-login">
                    {t("alreadyHaveAccount")}{" "}

                    <Link to="/login">
                        {t("loginHere")}
                    </Link>
                </p>

            </div>
        </div>
    );
}

export default Register;
