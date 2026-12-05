
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
    Milk,
    ShieldCheck,
    Droplets,
    Heart,
    CheckCircle2,
    ArrowRight,
    Target,
    Eye,
    Users,
    ClipboardList,
    Calculator
} from "lucide-react";

import { useLanguage } from "../context/LanguageContext";
import "./About.css";

function About() {
    const { t } = useLanguage();

    const [user, setUser] = useState(() => {
        try {
            return JSON.parse(sessionStorage.getItem("user"));
        } catch {
            return null;
        }
    });

    useEffect(() => {
        const updateUser = () => {
            try {
                setUser(JSON.parse(sessionStorage.getItem("user")));
            } catch {
                setUser(null);
            }
        };

        window.addEventListener("authChanged", updateUser);

        return () => {
            window.removeEventListener("authChanged", updateUser);
        };
    }, []);

    const isLoggedIn = Boolean(
        sessionStorage.getItem("token") && user?.role === "customer"
    );

    const features = [
        {
            icon: <ShieldCheck />,
            title: t("trustedService"),
            description: t("trustedServiceDesc")
        },
        {
            icon: <ClipboardList />,
            title: t("dailyMilkRecords"),
            description: t("dailyMilkRecordsDesc")
        },
        {
            icon: <Calculator />,
            title: t("accurateMonthlyBills"),
            description: t("accurateMonthlyBillsDesc")
        },
        {
            icon: <Heart />,
            title: t("customerSupport"),
            description: t("customerSupportDesc")
        }
    ];

    const services = [
        {
            icon: <Droplets />,
            title: t("freshMilkSupply"),
            description: t("freshMilkSupplyDesc")
        },
        {
            icon: <ClipboardList />,
            title: t("milkRecordManagement"),
            description: t("milkRecordManagementDesc")
        },
        {
            icon: <Calculator />,
            title: t("monthlyBillManagement"),
            description: t("monthlyBillManagementDesc")
        },
        {
            icon: <Users />,
            title: t("customerManagement"),
            description: t("customerManagementDesc")
        }
    ];

    return (
        <div className="about-page">

            {/* Hero Section */}
            <section className="about-hero">
                <div className="about-hero-content">
                    <span className="about-tag">
                        <Milk size={17} /> {t("aboutMilkCare")}
                    </span>

                    <h1>
                        {t("makingMilkManagement")}
                        <span> {t("simpleAndSmart")}</span>
                    </h1>

                    <p>
                        {t("aboutWelcomeDescription")}
                    </p>

                    {!isLoggedIn && (
                        <Link to="/register" className="about-primary-btn">
                            {t("joinMilkCare")} <ArrowRight size={19} />
                        </Link>
                    )}
                </div>

                <div className="about-hero-image">
                    <div className="about-image-circle">
                        <Milk size={115} strokeWidth={1.3} />
                    </div>

                    <div className="about-floating-card">
                        <CheckCircle2 size={22} />
                        <div>
                            <strong>{t("smartManagement")}</strong>
                            <small>{t("simpleAndReliable")}</small>
                        </div>
                    </div>
                </div>
            </section>

            {/* Who We Are */}
            <section className="about-who section-padding">
                <div className="about-who-image">
                    <div className="who-icon-circle">
                        <Milk size={90} />
                    </div>
                    <div className="who-small-icon">
                        <Droplets size={35} />
                    </div>
                </div>

                <div className="about-who-content">
                    <span className="section-label">{t("whoWeAre")}</span>
                    <h2>
                        {t("welcomeTo")} <span>MilkCare</span>
                    </h2>

                    <p>
                        {t("aboutWhoDescription1")}
                    </p>

                    <p>
                        {t("aboutWhoDescription2")}
                    </p>

                    <div className="about-check-list">
                        <p><CheckCircle2 /> {t("easyMilkRecordTracking")}</p>
                        <p><CheckCircle2 /> {t("transparentMonthlyBilling")}</p>
                        <p><CheckCircle2 /> {t("simpleCustomerExperience")}</p>
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="about-mission section-padding">
                <div className="about-section-heading">
                    <span className="section-label">{t("ourPurpose")}</span>
                    <h2>{t("ourMissionVision")}</h2>
                    <p>{t("missionVisionDescription")}</p>
                </div>

                <div className="mission-grid">
                    <div className="mission-card">
                        <div className="mission-icon">
                            <Target size={32} />
                        </div>
                        <h3>{t("ourMission")}</h3>
                        <p>
                            {t("ourMissionDescription")}
                        </p>
                    </div>

                    <div className="mission-card vision-card">
                        <div className="mission-icon">
                            <Eye size={32} />
                        </div>
                        <h3>{t("ourVision")}</h3>
                        <p>
                            {t("ourVisionDescription")}
                        </p>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="about-features section-padding">
                <div className="about-section-heading">
                    <span className="section-label">{t("whyMilkCare")}</span>
                    <h2>{t("whyChooseMilkCare")}</h2>
                    <p>{t("easyMilkManagementDescription")}</p>
                </div>

                <div className="about-feature-grid">
                    {features.map((item, index) => (
                        <div className="about-feature-card" key={index}>
                            <div className="feature-icon">
                                {item.icon}
                            </div>
                            <h3>{item.title}</h3>
                            <p>{item.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Our Services */}
            <section className="about-services section-padding">
                <div className="about-section-heading">
                    <span className="section-label">{t("whatWeOffer")}</span>
                    <h2>{t("ourServices")}</h2>
                    <p>
                        {t("aboutServicesDescription")}
                    </p>
                </div>

                <div className="about-service-grid">
                    {services.map((service, index) => (
                        <div className="about-service-card" key={index}>
                            <div className="service-icon">
                                {service.icon}
                            </div>
                            <h3>{service.title}</h3>
                            <p>{service.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Call To Action */}
            {!isLoggedIn && (
                <section className="about-cta">
                    <div>
                        <span>{t("joinOurMilkCareFamily")}</span>
                        <h2>{t("readyForSmarterMilkManagement")}</h2>
                        <p>
                            {t("aboutCtaDescription")}
                        </p>
                    </div>

                    <Link to="/register" className="about-cta-btn">
                        {t("registerNow")} <ArrowRight size={19} />
                    </Link>
                </section>
            )}

        </div>
    );
}

export default About;
