
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

import {
    Milk,
    Mail,
    Phone,
    MapPin,
    ArrowRight,
    Heart
} from "lucide-react";

import { useLanguage } from "../context/LanguageContext";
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
    const { t } = useLanguage();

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
        { name: t("dailyRecord"), path: "/milk-records" },
        { name: t("monthlyBill"), path: "/monthly-bill" },
        { name: t("myProfile"), path: "/profile" }
    ];

    const publicLinks = [
        { name: t("home"), path: "/" },
        { name: t("about"), path: "/about" }
    ];

    const navLinks = user?.role === "customer"
        ? [...publicLinks, ...customerLinks]
        : publicLinks;

    const services = [
        t("dailyMilkRecords"),
        t("morningEveningEntry"),
        t("monthlyBillCalculation"),
        t("paymentManagement"),
        t("customerManagement")
    ];

    return (
        <footer className="milk-footer">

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
                        {t("footerDescription")}
                    </p>

                    <div className="footer-tag">
                        {t("footerTagline")}
                    </div>

                </div>

                {/* Quick Links */}
                <div className="footer-column">

                    <h3>{t("quickLinks")}</h3>

                    <ul>
                        {navLinks.map((link) => (
                            <li key={link.path}>
                                <Link to={link.path}>
                                    <ArrowRight size={15} />
                                    {link.name}
                                </Link>
                            </li>
                        ))}

                        <li>
                            <Link to="/#contact">
                                <ArrowRight size={15} />
                                {t("contact")}
                            </Link>
                        </li>
                    </ul>

                </div>

                {/* Services */}
                <div className="footer-column">

                    <h3>{t("ourServices")}</h3>

                    <ul>
                        {services.map((service, index) => (
                            <li key={index}>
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

                    <h3>{t("contactUs")}</h3>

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
                        <span className="e-link">
                            support@milkcare.com
                        </span>
                    </div>

                    <div className="footer-contact-item">
                        <div className="footer-contact-icon">
                            <MapPin size={18} />
                        </div>
                        <span>{t("gujaratIndia")}</span>
                    </div>

                    <Link to="/register" className="footer-join-btn">
                        {t("joinMilkCare")}
                        <ArrowRight size={17} />
                    </Link>

                </div>

            </div>

            {/* Bottom Footer */}
            <div className="footer-bottom">

                <p>
                    © {new Date().getFullYear()} MilkCare.
                    {t("allRightsReserved")}
                </p>

                <p className="footer-made">
                    {t("madeWith")}
                    <Heart size={15} fill="currentColor" />
                    {t("forBetterMilkManagement")}
                </p>

            </div>

        </footer>
    );
}

export default Footer;
