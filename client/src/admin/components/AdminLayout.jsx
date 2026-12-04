
import { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import { Menu } from "lucide-react";
import AdminSidebar from "./AdminSidebar";
import "./AdminLayout.css";

function AdminLayout() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    // Close sidebar automatically when mobile page scrolls
    useEffect(() => {
        if (!sidebarOpen) return;

        const handleScroll = () => {
            if (window.innerWidth <= 768) {
                setSidebarOpen(false);
            }
        };

        window.addEventListener("scroll", handleScroll, {
            passive: true
        });

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, [sidebarOpen]);

    return (
        <div className="admin-layout">

            <AdminSidebar
                sidebarOpen={sidebarOpen}
                setSidebarOpen={setSidebarOpen}
            />

            <main className="admin-main">

                <button
                    className="sidebar-toggle"
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                    aria-label="Toggle sidebar"
                >
                    <Menu size={24} />
                </button>

                <Outlet />

            </main>
        </div>
    );
}

export default AdminLayout;
