
import { useState, useEffect } from "react";

import {
    Link,
    NavLink,
    useNavigate,
    useLocation
} from "react-router-dom";

import {
    Milk,
    Menu,
    X,
    UserRound,
    LogOut,
    Languages
} from "lucide-react";

import { useLanguage } from "../context/LanguageContext";

import "./Navbar.css";

function getStoredUser() {
    try {
        return JSON.parse(sessionStorage.getItem("user")) || null;
    } catch {
        return null;
    }
}

function Navbar() {
    const [open, setOpen] = useState(false);
    const [user, setUser] = useState(getStoredUser);

    const { language, setLanguage, t } = useLanguage();

    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const updateUser = () => {
            setUser(getStoredUser());
        };

        window.addEventListener("authChanged", updateUser);

        return () => {
            window.removeEventListener("authChanged", updateUser);
        };
    }, []);

    // Close mobile menu when scrolling
    useEffect(() => {
        const handleScroll = () => {
            setOpen(false);
        };

        window.addEventListener("scroll", handleScroll, {
            passive: true
        });

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    // Close menu when route changes
    useEffect(() => {
        setOpen(false);
    }, [location.pathname]);

    const publicLinks = [
        { name: t("home"), path: "/" },
        { name: t("about"), path: "/about" }
    ];

    const customerLinks = [
        { name: t("dailyRecord"), path: "/milk-records" },
        { name: t("monthlyBill"), path: "/monthly-bill" },
        { name: t("myProfile"), path: "/profile" }
    ];

    const navLinks =
        user?.role === "customer"
            ? [...publicLinks, ...customerLinks]
            : publicLinks;

    // Logout
    const handleLogout = () => {
        sessionStorage.removeItem("token");
        sessionStorage.removeItem("user");

        setUser(null);
        setOpen(false);

        window.dispatchEvent(new Event("authChanged"));

        navigate("/");
    };

    // Language Selector
    const LanguageSelector = () => (
        <div className="navbar-language">
            <Languages size={19} className="navbar-language-icon" />

            <select
                className="navbar-language-select"
                value={language}
                onChange={(e) => {
                    setLanguage(e.target.value);
                    setOpen(false);
                }}
                aria-label="Select website language"
            >
                <option value="English">English</option>
                <option value="Gujarati">ગુજરાતી</option>
            </select>
        </div>
    );

    // Auth Buttons
    const AuthButtons = () => (
        <div className="navbar-buttons">
            {!user || user.role !== "customer" ? (
                <>
                    <Link
                        to="/register"
                        className="navbar-register"
                        onClick={() => setOpen(false)}
                    >
                        {t("register")}
                    </Link>

                    <Link
                        to="/login"
                        className="navbar-login"
                        onClick={() => setOpen(false)}
                    >
                        {t("login")}
                    </Link>
                </>
            ) : (
                <>
                    <span className="navbar-user">
                        <UserRound size={17} />
                        {user.name}
                    </span>

                    <button
                        className="navbar-logout"
                        onClick={handleLogout}
                    >
                        <LogOut size={16} />
                        {t("logout")}
                    </button>
                </>
            )}
        </div>
    );

    return (
        <nav className="milk-navbar">
            <div className="navbar-container">

                {/* Logo */}
                <Link to="/" className="navbar-logo">
                    <div className="navbar-logo-icon">
                        <Milk size={25} />
                    </div>

                    <h2>
                        Milk<span>Care</span>
                    </h2>
                </Link>

                {/* Desktop Menu */}
                <div className="navbar-menu">
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.path}
                            to={link.path}
                            className={({ isActive }) =>
                                `navbar-link ${isActive ? "active" : ""}`
                            }
                        >
                            {link.name}
                        </NavLink>
                    ))}

                    <Link
                        to="/#contact"
                        className="navbar-link"
                    >
                        {t("contact")}
                    </Link>
                </div>

                {/* Desktop Right Side */}
                <div className="navbar-right">
                    <AuthButtons />
                    <LanguageSelector />
                </div>

                {/* Mobile Toggle */}
                <button
                    className="navbar-toggle"
                    onClick={() => setOpen(!open)}
                    aria-label="Toggle navigation menu"
                    aria-expanded={open}
                >
                    {open ? <X size={25} /> : <Menu size={25} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {open && (
                <div className="mobile-navbar-menu">
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.path}
                            to={link.path}
                            onClick={() => setOpen(false)}
                            className={({ isActive }) =>
                                `mobile-navbar-link ${isActive ? "active" : ""}`
                            }
                        >
                            {link.name}
                        </NavLink>
                    ))}

                    <Link
                        to="/#contact"
                        onClick={() => setOpen(false)}
                        className="mobile-navbar-link"
                    >
                        {t("contact")}
                    </Link>

                    {/* Mobile Right Side */}
                    <div className="mobile-navbar-actions">
                        <LanguageSelector />
                        <AuthButtons />
                    </div>
                </div>
            )}
        </nav>
    );
}

export default Navbar;
