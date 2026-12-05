
import {
    User,
    Mail,
    Phone,
    MapPin,
    ShieldCheck,
    CalendarDays,
    Lock,
    Milk
} from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";
import "./Profile.css";

function Profile() {
    const { t } = useLanguage();

    return (
        <div className="profile-page">
            <div className="profile-container">

                <div className="profile-heading">
                    <span className="profile-tag">
                        <Milk size={16} /> {t("milkCareCustomer")}
                    </span>

                    <h1>{t("myProfile")}</h1>
                    <p>{t("profileDescription")}</p>
                </div>

                <div className="profile-card">

                    <div className="profile-top">
                        <div className="profile-avatar">
                            <User size={45} />
                        </div>

                        <div>
                            <h2>{t("customerProfile")}</h2>
                            <p>{t("personalAccountInformation")}</p>
                        </div>
                    </div>

                    <div className="profile-details">

                        <div className="profile-detail-item">
                            <div className="profile-detail-icon">
                                <User size={20} />
                            </div>
                            <div>
                                <span>{t("fullName")}</span>
                                <h3>--</h3>
                            </div>
                        </div>

                        <div className="profile-detail-item">
                            <div className="profile-detail-icon">
                                <Mail size={20} />
                            </div>
                            <div>
                                <span>{t("emailAddress")}</span>
                                <h3>--</h3>
                            </div>
                        </div>

                        <div className="profile-detail-item">
                            <div className="profile-detail-icon">
                                <Phone size={20} />
                            </div>
                            <div>
                                <span>{t("mobileNumber")}</span>
                                <h3>--</h3>
                            </div>
                        </div>

                        <div className="profile-detail-item">
                            <div className="profile-detail-icon">
                                <MapPin size={20} />
                            </div>
                            <div>
                                <span>{t("address")}</span>
                                <h3>--</h3>
                            </div>
                        </div>

                        <div className="profile-detail-item">
                            <div className="profile-detail-icon">
                                <ShieldCheck size={20} />
                            </div>
                            <div>
                                <span>{t("accountStatus")}</span>
                                <h3 className="profile-pending">--</h3>
                            </div>
                        </div>

                        <div className="profile-detail-item">
                            <div className="profile-detail-icon">
                                <CalendarDays size={20} />
                            </div>
                            <div>
                                <span>{t("registrationDate")}</span>
                                <h3>--</h3>
                            </div>
                        </div>

                    </div>

                    <div className="profile-info-note">
                        <ShieldCheck size={20} />
                        <p>
                            {t("profileDatabaseNote")}
                        </p>
                    </div>

                    <button className="profile-password-btn" disabled>
                        <Lock size={18} />
                        {t("changePassword")}
                    </button>

                </div>

            </div>
        </div>
    );
}

export default Profile;
