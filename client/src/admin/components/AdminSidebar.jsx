
import { NavLink } from "react-router-dom";
import {
    Milk,
    LayoutDashboard,
    Users,
    Droplets,
    Calculator,
    Settings,
    LogOut,
    X
} from "lucide-react";

import "./AdminSidebar.css";

function AdminSidebar({ sidebarOpen, setSidebarOpen }) {

    const menuItems = [
        { name: "Dashboard", path: "/admin/dashboard", icon: <LayoutDashboard /> },
        { name: "Customers", path: "/admin/customers", icon: <Users /> },
        { name: "Daily Milk Entry", path: "/admin/daily-entry", icon: <Droplets /> },
        { name: "Monthly Bills", path: "/admin/monthly-bills", icon: <Calculator /> },
        { name: "Settings", path: "/admin/settings", icon: <Settings /> }
    ];

    return (
        <>
            <div
                className={`sidebar-overlay ${sidebarOpen ? "active" : ""}`}
                onClick={() => setSidebarOpen(false)}
            />

            <aside className={`admin-sidebar ${sidebarOpen ? "open" : ""}`}>

                <div className="admin-logo">
                    <div className="admin-logo-icon">
                        <Milk size={27} />
                    </div>

                    <div>
                        <h2>MilkCare</h2>
                        <span>ADMIN PANEL</span>
                    </div>

                    <button
                        className="sidebar-close"
                        onClick={() => setSidebarOpen(false)}
                        aria-label="Close sidebar"
                    >
                        <X size={22} />
                    </button>
                </div>

                <div className="sidebar-menu-title">
                    MAIN MENU
                </div>

                <nav className="admin-menu">
                    {menuItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            onClick={() => setSidebarOpen(false)}
                            className={({ isActive }) =>
                                isActive
                                    ? "admin-menu-link active"
                                    : "admin-menu-link"
                            }
                        >
                            {item.icon}
                            <span>{item.name}</span>
                        </NavLink>
                    ))}
                </nav>

                <div className="sidebar-bottom">

                    <div className="admin-help">
                        <Milk size={24} />
                        <h4>MilkCare Support</h4>
                        <p>Manage your milk business easily.</p>
                    </div>

                    <NavLink
                        to="/"
                        className="admin-logout"
                        onClick={() => setSidebarOpen(false)}
                    >
                        <LogOut size={19} />
                        <span>Back to Website</span>
                    </NavLink>

                </div>

            </aside>
        </>
    );
}

export default AdminSidebar;
