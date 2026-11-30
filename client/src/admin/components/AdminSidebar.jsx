
import { NavLink } from "react-router-dom";
import {
    Milk,
    LayoutDashboard,
    Users,
    Droplets,
    Calculator,
    CreditCard,
    ChartNoAxesCombined,
    Settings,
    LogOut
} from "lucide-react";

import "./AdminSidebar.css";

function AdminSidebar() {

    const menuItems = [
        { name: "Dashboard", path: "/admin/dashboard", icon: <LayoutDashboard /> },
        { name: "Customers", path: "/admin/customers", icon: <Users /> },
        { name: "Daily Milk Entry", path: "/admin/daily-entry", icon: <Droplets /> },
        { name: "Monthly Bills", path: "/admin/monthly-bills", icon: <Calculator /> },
        { name: "Settings", path: "/admin/settings", icon: <Settings /> }
    ];

    return (
        <aside className="admin-sidebar">

            <div className="admin-logo">
                <div className="admin-logo-icon">
                    <Milk size={27} />
                </div>

                <div>
                    <h2>MilkCare</h2>
                    <span>ADMIN PANEL</span>
                </div>
            </div>

            <div className="sidebar-menu-title">
                MAIN MENU
            </div>

            <nav className="admin-menu">

                {menuItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            isActive ? "admin-menu-link active" : "admin-menu-link"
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

                <NavLink to="/" className="admin-logout">
                    <LogOut size={19} />
                    <span>Back to Website</span>
                </NavLink>
            </div>

        </aside>
    );
}

export default AdminSidebar;
