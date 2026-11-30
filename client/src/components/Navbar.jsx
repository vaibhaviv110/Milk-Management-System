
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
    LogOut
} from "lucide-react";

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

    const navigate = useNavigate();
    const location = useLocation();

    // Update user after login/logout
    useEffect(() => {
        const updateUser = () => {
            setUser(getStoredUser());
        };

        window.addEventListener("authChanged", updateUser);

        return () => {
            window.removeEventListener("authChanged", updateUser);
        };
    }, []);

    // Automatically close mobile menu when user scrolls
    useEffect(() => {
        const handleScroll = () => {
            setOpen(false);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    // Close mobile menu when route changes
    useEffect(() => {
        setOpen(false);
    }, [location.pathname]);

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

    // Logout Function
    const handleLogout = () => {
        sessionStorage.removeItem("token");
        sessionStorage.removeItem("user");

        setUser(null);
        setOpen(false);

        window.dispatchEvent(new Event("authChanged"));

        navigate("/");
    };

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
                            key={link.name}
                            to={link.path}
                            className={({ isActive }) =>
                                `navbar-link ${isActive ? "active" : ""}`
                            }
                        >
                            {link.name}
                        </NavLink>
                    ))}

                    <Link to="/#contact" className="navbar-link">
                        Contact
                    </Link>

                </div>

                {/* Desktop Buttons */}
                <div className="navbar-buttons">

                    {!user || user.role !== "customer" ? (
                        <>
                            <Link to="/register" className="navbar-register">
                                Register
                            </Link>

                            <Link to="/login" className="navbar-login">
                                Login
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
                                Logout
                            </button>
                        </>
                    )}

                </div>

                {/* Mobile Toggle Button */}
                <button
                    className="navbar-toggle"
                    onClick={() => setOpen(!open)}
                    aria-label="Toggle navigation menu"
                    aria-expanded={open}
                >
                    {open ? <X size={25} /> : <Menu size={25} />}
                </button>

            </div>

            {/* Mobile Dropdown Menu */}
            {open && (
                <div className="mobile-navbar-menu">

                    {navLinks.map((link) => (
                        <NavLink
                            key={link.name}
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
                        Contact
                    </Link>

                    {/* Mobile Buttons */}
                    <div className="mobile-navbar-buttons">

                        {!user || user.role !== "customer" ? (
                            <>
                                <Link
                                    to="/register"
                                    className="navbar-register"
                                    onClick={() => setOpen(false)}
                                >
                                    Register
                                </Link>

                                <Link
                                    to="/login"
                                    className="navbar-login"
                                    onClick={() => setOpen(false)}
                                >
                                    Login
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
                                    Logout
                                </button>
                            </>
                        )}

                    </div>

                </div>
            )}

        </nav>
    );
}

export default Navbar;
