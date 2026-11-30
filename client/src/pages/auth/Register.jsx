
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
import "./Register.css";

function Register() {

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
            setError("Password must be at least 6 characters.");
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
                "Registration successful! Wait for admin approval."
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
                "Registration failed. Please try again."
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

                    <h1>Create Your Account</h1>

                    <p>
                        Register with MilkCare and manage your milk records easily.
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
                        <label>Full Name</label>

                        <div className="input-box">
                            <User size={20} />

                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter your full name"
                                autoComplete="name"
                                required
                            />
                        </div>
                    </div>

                    {/* Email */}
                    <div className="register-field">
                        <label>Email Address</label>

                        <div className="input-box">
                            <Mail size={20} />

                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter your email"
                                autoComplete="email"
                                required
                            />
                        </div>
                    </div>

                    {/* Phone */}
                    <div className="register-field">
                        <label>Mobile Number</label>

                        <div className="input-box">
                            <Phone size={20} />

                            <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="Enter your mobile number"
                                autoComplete="tel"
                                required
                            />
                        </div>
                    </div>

                    {/* Address */}
                    <div className="register-field">
                        <label>Address</label>

                        <div className="input-box">
                            <MapPin size={20} />

                            <input
                                type="text"
                                name="address"
                                value={formData.address}
                                onChange={handleChange}
                                placeholder="Enter your address"
                                autoComplete="street-address"
                                required
                            />
                        </div>
                    </div>

                    {/* Daily Milk Quantity */}
                    <div className="register-field">
                        <label>Daily Milk Quantity</label>

                        <div className="input-box">
                            <Droplets size={20} />

                            <select
                                name="dailyMilkQuantity"
                                value={formData.dailyMilkQuantity}
                                onChange={handleChange}
                                required
                            >
                                <option value="0.25">250 ML</option>
                                <option value="0.5">500 ML</option>
                                <option value="0.75">750 ML</option>
                                <option value="1">1 Litre</option>
                                <option value="1.5">1.5 Litre</option>
                                <option value="2">2 Litre</option>
                                <option value="2.5">2.5 Litre</option>
                                <option value="3">3 Litre</option>
                            </select>
                        </div>
                    </div>

                    {/* Delivery Time */}
                    <div className="register-field">
                        <label>Milk Delivery Time</label>

                        <div className="input-box">
                            <Clock size={20} />

                            <select
                                name="deliveryTime"
                                value={formData.deliveryTime}
                                onChange={handleChange}
                                required
                            >
                                <option value="Morning">Morning</option>
                                <option value="Evening">Evening</option>
                                <option value="Both">Morning & Evening</option>
                            </select>
                        </div>
                    </div>

                    {/* Daily Price */}
                    <div className="register-field">
                        <label>Estimated Daily Milk Price</label>

                        <div className="input-box">
                            <IndianRupee size={20} />

                            <input
                                type="text"
                                value={`₹${dailyPrice}`}
                                readOnly
                            />
                        </div>

                        <small>
                            ₹80 per litre × {formData.dailyMilkQuantity} litre
                        </small>
                    </div>

                    {/* Password */}
                    <div className="register-field">
                        <label>Password</label>

                        <div className="input-box">
                            <Lock size={20} />

                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Create password"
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
                        {loading ? "Creating Account..." : "Create Account"}
                    </button>

                </form>

                {/* Login Link */}
                <p className="register-login">
                    Already have an account?{" "}
                    <Link to="/login">
                        Login Here
                    </Link>
                </p>

            </div>
        </div>
    );
}

export default Register;
