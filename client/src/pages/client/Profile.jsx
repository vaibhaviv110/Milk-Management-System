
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

import "./Profile.css";

function Profile() {
    return (
        <div className="profile-page">
            <div className="profile-container">

                <div className="profile-heading">
                    <span className="profile-tag">
                        <Milk size={16} /> MILKCARE CUSTOMER
                    </span>

                    <h1>My Profile</h1>
                    <p>View your personal information and account details.</p>
                </div>

                <div className="profile-card">

                    <div className="profile-top">
                        <div className="profile-avatar">
                            <User size={45} />
                        </div>

                        <div>
                            <h2>Customer Profile</h2>
                            <p>Your personal account information</p>
                        </div>
                    </div>

                    <div className="profile-details">

                        <div className="profile-detail-item">
                            <div className="profile-detail-icon">
                                <User size={20} />
                            </div>
                            <div>
                                <span>Full Name</span>
                                <h3>--</h3>
                            </div>
                        </div>

                        <div className="profile-detail-item">
                            <div className="profile-detail-icon">
                                <Mail size={20} />
                            </div>
                            <div>
                                <span>Email Address</span>
                                <h3>--</h3>
                            </div>
                        </div>

                        <div className="profile-detail-item">
                            <div className="profile-detail-icon">
                                <Phone size={20} />
                            </div>
                            <div>
                                <span>Mobile Number</span>
                                <h3>--</h3>
                            </div>
                        </div>

                        <div className="profile-detail-item">
                            <div className="profile-detail-icon">
                                <MapPin size={20} />
                            </div>
                            <div>
                                <span>Address</span>
                                <h3>--</h3>
                            </div>
                        </div>

                        <div className="profile-detail-item">
                            <div className="profile-detail-icon">
                                <ShieldCheck size={20} />
                            </div>
                            <div>
                                <span>Account Status</span>
                                <h3 className="profile-pending">--</h3>
                            </div>
                        </div>

                        <div className="profile-detail-item">
                            <div className="profile-detail-icon">
                                <CalendarDays size={20} />
                            </div>
                            <div>
                                <span>Registration Date</span>
                                <h3>--</h3>
                            </div>
                        </div>

                    </div>

                    <div className="profile-info-note">
                        <ShieldCheck size={20} />
                        <p>
                            Your profile information will appear here after
                            your account is connected to the database.
                        </p>
                    </div>

                    <button className="profile-password-btn" disabled>
                        <Lock size={18} />
                        Change Password
                    </button>

                </div>

            </div>
        </div>
    );
}

export default Profile;
