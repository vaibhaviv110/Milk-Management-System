
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

import {
    Milk,
    Mail,
    Phone,
    MapPin,
    ArrowRight,
    Heart,
    Pointer
} from "lucide-react";

import "./Footer.css";

function getStoredUser() {
    try {
        return JSON.parse(sessionStorage.getItem("user")) || null;
    } catch {
        return null;
    }
}

function Footer() {

    const [user, setUser] = useState(getStoredUser);

    useEffect(() => {
        const updateUser = () => {
            setUser(getStoredUser());
        };

        window.addEventListener("authChanged", updateUser);

        return () => {
            window.removeEventListener("authChanged", updateUser);
        };
    }, []);

    const customerLinks = [
        { name: "Daily Record", path: "/milk-records" },
        { name: "Monthly Bill", path: "/monthly-bill" },
        { name: "My Profile", path: "/profile" }
    ];

    const publicLinks = [
        { name: "Home", path: "/" },
        { name: "About", path: "/about" }
    ];

    const navLinks = user?.role === "customer"
        ? [...publicLinks, ...customerLinks]
        : publicLinks;

    const services = [
        "Daily Milk Records",
        "Morning & Evening Entry",
        "Monthly Bill Calculation",
        "Payment Management",
        "Customer Management"
    ];

    return (
        <footer className="milk-footer">

            {/* Decorative Background */}
            <div className="footer-glow footer-glow-one"></div>
            <div className="footer-glow footer-glow-two"></div>

            <div className="footer-container">

                {/* Brand Section */}
                <div className="footer-brand">

                    <Link to="/" className="footer-logo">

                        <div className="footer-logo-icon">
                            <Milk size={27} />
                        </div>

                        <h2>
                            Milk<span>Care</span>
                        </h2>

                    </Link>

                    <p className="footer-description">
                        MilkCare makes daily milk management simple and smart.
                        Manage daily milk records, customer details and monthly
                        bills easily from one platform.
                    </p>

                    <div className="footer-tag">
                        Fresh. Simple. Smart.
                    </div>

                </div>

                {/* Quick Links - Same as Navbar */}
                <div className="footer-column">

                    <h3>Quick Links</h3>

                    <ul>
                        {navLinks.map((link) => (
                            <li key={link.name}>
                                <Link to={link.path}>
                                    <ArrowRight size={15} />
                                    {link.name}
                                </Link>
                            </li>
                        ))}

                        <li>
                            <Link to="/#contact">
                                <ArrowRight size={15} />
                                Contact
                            </Link>
                        </li>
                    </ul>

                </div>

                {/* Services */}
                <div className="footer-column">

                    <h3>Our Services</h3>

                    <ul>
                        {services.map((service) => (
                            <li key={service}>
                                <span className="footer-service">
                                    <span className="footer-dot"></span>
                                    {service}
                                </span>
                            </li>
                        ))}
                    </ul>

                </div>

                {/* Contact */}
                <div className="footer-column footer-contact">

                    <h3>Contact Us</h3>

                    <div className="footer-contact-item">

                        <div className="footer-contact-icon">
                            <Phone size={18} />
                        </div>

                        <span>+91 98765 43210</span>

                    </div>

                    <div className="footer-contact-item">

                        <div className="footer-contact-icon">
                            <Mail size={18} />
                        </div>

                        <span className="e-link">support@milkcare.com</span>

                    </div>

                    <div className="footer-contact-item">

                        <div className="footer-contact-icon">
                            <MapPin size={18} />
                        </div>

                        <span>Gujarat, India</span>

                    </div>

                    <Link to="/register" className="footer-join-btn">
                        Join MilkCare
                        <ArrowRight size={17} />
                    </Link>

                </div>

            </div>

            {/* Bottom Footer */}
            <div className="footer-bottom">

                <p>
                    © {new Date().getFullYear()} MilkCare.
                    All Rights Reserved.
                </p>

                <p className="footer-made">
                    Made with
                    <Heart size={15} fill="currentColor" />
                    for better milk management.
                </p>

            </div>

        </footer>
    );
}

export default Footer;
