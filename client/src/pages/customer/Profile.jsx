
import { useEffect, useState } from "react";
import {
    UserRound,
    Mail,
    Phone,
    MapPin,
    Droplets,
    Clock,
    ShieldCheck,
    RefreshCw
} from "lucide-react";

import API from "../../api/axios";
import { useLanguage } from "../../context/LanguageContext";
import "./Profile.css";

function Profile() {
    const { t, language } = useLanguage();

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
                t("unableToLoadProfile")
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProfile();
    }, []);

    const translateStatus = (status) => {
        if (status === "pending") return t("pending");
        if (status === "approved") return t("approved");
        if (status === "rejected") return t("rejected");

        return status;
    };

    const translateRole = (role) => {
        if (role === "customer") return t("customerRole");
        if (role === "admin") return t("adminRole");

        return role;
    };

    const translateDeliveryTime = (time) => {
        if (time === "Both") return t("morningEvening");
        if (time === "Morning") return t("morning");
        if (time === "Evening") return t("evening");

        return time;
    };

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString(
            language === "Gujarati" ? "gu-IN" : "en-IN"
        );
    };

    if (loading) {
        return (
            <div className="profile-page">
                <div className="profile-message">
                    {t("loadingProfile")}
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="profile-page">
                <div className="profile-error">{error}</div>

                <button
                    className="profile-refresh"
                    onClick={fetchProfile}
                >
                    <RefreshCw size={17} />
                    {t("tryAgain")}
                </button>
            </div>
        );
    }

    if (!profile) return null;

    const details = [
        {
            icon: UserRound,
            label: t("fullName"),
            value: profile.name
        },
        {
            icon: Mail,
            label: t("emailAddress"),
            value: profile.email
        },
        {
            icon: Phone,
            label: t("mobileNumber"),
            value: profile.phone
        },
        {
            icon: MapPin,
            label: t("address"),
            value: profile.address
        },
        {
            icon: Droplets,
            label: t("dailyMilkQuantity"),
            value: `${profile.dailyMilkQuantity} ${t("litre")}`
        },
        {
            icon: Clock,
            label: t("deliveryTime"),
            value: translateDeliveryTime(profile.deliveryTime)
        }
    ];

    return (
        <div className="profile-page">

            <div className="profile-heading">
                <div>
                    <h1>{t("myProfile")}</h1>
                    <p>{t("registeredAccountInformation")}</p>
                </div>

                <button
                    className="profile-refresh"
                    onClick={fetchProfile}
                >
                    <RefreshCw size={17} />
                    {t("refresh")}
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
                        {translateStatus(profile.status)}
                    </span>
                </div>

                <div className="profile-details">
                    <h3>{t("personalInformation")}</h3>

                    <div className="profile-grid">
                        {details.map((item) => {
                            const Icon = item.icon;

                            return (
                                <div
                                    className="profile-detail-item"
                                    key={item.label}
                                >
                                    <div className="profile-detail-icon">
                                        <Icon size={21} />
                                    </div>

                                    <div>
                                        <span>{item.label}</span>
                                        <strong>
                                            {item.value || t("notAvailable")}
                                        </strong>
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
                        <h3>{t("accountInformation")}</h3>

                        <p>
                            {t("accountRole")}:{" "}
                            <strong>
                                {translateRole(profile.role)}
                            </strong>
                        </p>

                        <p>
                            {t("accountStatus")}:{" "}
                            <strong>
                                {translateStatus(profile.status)}
                            </strong>
                        </p>

                        {profile.createdAt && (
                            <p>
                                {t("registeredOn")}:{" "}
                                <strong>
                                    {formatDate(profile.createdAt)}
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
