
import { useEffect, useState } from "react";
import {
    UserRound,
    Mail,
    Phone,
    MapPin,
    Droplets,
    Clock,
    ShieldCheck,
    CalendarDays,
    RefreshCw
} from "lucide-react";

import API from "../../api/axios";
import "./Profile.css";

function Profile() {
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchProfile = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await API.get("/client/profile");
            setProfile(response.data.profile);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load profile. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProfile();
    }, []);

    if (loading) {
        return (
            <div className="profile-page">
                <div className="profile-message">Loading profile...</div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="profile-page">
                <div className="profile-error">{error}</div>
                <button className="profile-refresh" onClick={fetchProfile}>
                    <RefreshCw size={17} /> Try Again
                </button>
            </div>
        );
    }

    if (!profile) return null;

    const details = [
        {
            icon: UserRound,
            label: "Full Name",
            value: profile.name
        },
        {
            icon: Mail,
            label: "Email Address",
            value: profile.email
        },
        {
            icon: Phone,
            label: "Mobile Number",
            value: profile.phone
        },
        {
            icon: MapPin,
            label: "Address",
            value: profile.address
        },
        {
            icon: Droplets,
            label: "Daily Milk Quantity",
            value: `${profile.dailyMilkQuantity} Litre`
        },
        {
            icon: Clock,
            label: "Delivery Time",
            value:
                profile.deliveryTime === "Both"
                    ? "Morning & Evening"
                    : profile.deliveryTime
        }
    ];

    return (
        <div className="profile-page">

            <div className="profile-heading">
                <div>
                    <h1>My Profile</h1>
                    <p>View your registered account information</p>
                </div>

                <button className="profile-refresh" onClick={fetchProfile}>
                    <RefreshCw size={17} />
                    Refresh
                </button>
            </div>

            <div className="profile-card">

                <div className="profile-banner">
                    <div className="profile-avatar">
                        <UserRound size={42} />
                    </div>

                    <div className="profile-user-info">
                        <h2>{profile.name}</h2>
                        <p>{profile.email}</p>
                    </div>

                    <span className={`profile-status ${profile.status}`}>
                        {profile.status}
                    </span>
                </div>

                <div className="profile-details">
                    <h3>Personal Information</h3>

                    <div className="profile-grid">
                        {details.map((item) => {
                            const Icon = item.icon;

                            return (
                                <div className="profile-detail-item" key={item.label}>
                                    <div className="profile-detail-icon">
                                        <Icon size={21} />
                                    </div>

                                    <div>
                                        <span>{item.label}</span>
                                        <strong>{item.value || "Not Available"}</strong>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                <div className="profile-account-info">
                    <div className="profile-account-icon">
                        <ShieldCheck size={22} />
                    </div>

                    <div>
                        <h3>Account Information</h3>
                        <p>
                            Account Role: <strong>{profile.role}</strong>
                        </p>
                        <p>
                            Account Status: <strong>{profile.status}</strong>
                        </p>

                        {profile.createdAt && (
                            <p>
                                Registered On:{" "}
                                <strong>
                                    {new Date(profile.createdAt).toLocaleDateString("en-IN")}
                                </strong>
                            </p>
                        )}
                    </div>
                </div>

            </div>
        </div>
    );
}

export default Profile;
