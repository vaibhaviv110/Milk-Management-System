
import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";

import {
    Milk,
    Truck,
    Calculator,
    CreditCard,
    Droplets,
    CheckCircle2,
    ArrowRight,
    Phone,
    Mail,
    MapPin
} from "lucide-react";

import { useLanguage } from "../context/LanguageContext";
import "./Home.css";

function Home() {
    const location = useLocation();
    const { t } = useLanguage();

    // Contact section scroll handling
    useEffect(() => {
        if (location.hash === "#contact") {
            const timer = setTimeout(() => {
                const contactSection = document.getElementById("contact");

                if (contactSection) {
                    contactSection.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });
                }
            }, 300);

            return () => clearTimeout(timer);
        }
    }, [location.pathname, location.hash]);

    const services = [
        {
            icon: <Truck />,
            title: t("freshMilkDelivery"),
            description: t("freshMilkDeliveryDesc")
        },
        {
            icon: <Droplets />,
            title: t("dailyMilkTracking"),
            description: t("dailyMilkTrackingDesc")
        },
        {
            icon: <Calculator />,
            title: t("monthlyBilling"),
            description: t("monthlyBillingDesc")
        },
        {
            icon: <CreditCard />,
            title: t("paymentManagement"),
            description: t("paymentManagementDesc")
        }
    ];

    const steps = [
        {
            number: "01",
            title: t("register"),
            description: t("registerStepDesc")
        },
        {
            number: "02",
            title: t("getApproved"),
            description: t("getApprovedDesc")
        },
        {
            number: "03",
            title: t("trackRecords"),
            description: t("trackRecordsDesc")
        },
        {
            number: "04",
            title: t("getYourBill"),
            description: t("getYourBillDesc")
        }
    ];

    const features = [
        t("featureDailyRecords"),
        t("featureMorningEvening"),
        t("featureMonthlyBill"),
        t("featurePaymentRecords"),
        t("featureSecureAccount"),
        t("featureSimpleDashboard")
    ];

    return (
        <main className="home-page">

            {/* HERO SECTION */}
            <section className="hero-section" id="home">
                <div className="home-container hero-layout">

                    <div className="hero-content">

                        <span className="hero-tag">
                            <span className="tag-dot"></span>
                            {t("smartMilkManagement")}
                        </span>

                        <h1>
                            {t("freshMilk")}
                            <br />
                            <span>{t("smartLiving")}</span>
                        </h1>

                        <p>
                            {t("heroDescription")}
                        </p>

                        <div className="hero-buttons">
                            <Link to="/register" className="primary-btn">
                                {t("getStarted")}
                                <ArrowRight size={18} />
                            </Link>

                            <a href="#about" className="secondary-btn">
                                {t("exploreMore")}
                            </a>
                        </div>

                        <div className="hero-stats">
                            <div>
                                <h3>100%</h3>
                                <p>{t("easyTracking")}</p>
                            </div>

                            <div>
                                <h3>24/7</h3>
                                <p>{t("recordAccess")}</p>
                            </div>

                            <div>
                                <h3>{t("easy")}</h3>
                                <p>{t("billManagement")}</p>
                            </div>
                        </div>

                    </div>

                    <div className="hero-visual">
                        <div className="hero-circle"></div>

                        <div className="floating-card floating-left">
                            <Droplets size={20} />
                            <div>
                                <strong>{t("freshMilk")}</strong>
                                <small>{t("dailyRecords")}</small>
                            </div>
                        </div>

                        <div className="milk-illustration">
                            <div className="milk-icon-box">
                                <Milk size={85} strokeWidth={1.4} />
                            </div>

                            <h2>MilkCare</h2>
                            <p>{t("footerTagline")}</p>
                            <span className="milk-decoration"></span>
                        </div>

                        <div className="floating-card floating-right">
                            <CheckCircle2 size={20} />
                            <div>
                                <strong>{t("easyBilling")}</strong>
                                <small>{t("monthlyTracking")}</small>
                            </div>
                        </div>
                    </div>

                </div>
            </section>

            {/* ABOUT SECTION */}
            <section className="about-section" id="about">
                <div className="home-container about-content">

                    <span className="section-tag">
                        {t("aboutMilkCare")}
                    </span>

                    <h2>
                        {t("makingMilkManagement")}
                        <span>{t("simpleAndSmart")}</span>
                    </h2>

                    <p>
                        {t("aboutDescription")}
                    </p>

                    <div className="about-points">
                        <div>
                            <CheckCircle2 />
                            <span>{t("easyCustomerAccess")}</span>
                        </div>

                        <div>
                            <CheckCircle2 />
                            <span>{t("accurateDailyRecords")}</span>
                        </div>

                        <div>
                            <CheckCircle2 />
                            <span>{t("automaticMonthlyBilling")}</span>
                        </div>
                    </div>

                </div>
            </section>

            {/* SERVICES SECTION */}
            <section className="services-section" id="services">
                <div className="home-container">

                    <div className="section-heading">
                        <span className="section-tag">
                            {t("ourServices")}
                        </span>

                        <h2>
                            {t("everythingYouNeed")}
                            <span>{t("inOnePlace")}</span>
                        </h2>

                        <p>
                            {t("servicesDescription")}
                        </p>
                    </div>

                    <div className="services-grid">
                        {services.map((service, index) => (
                            <div className="service-card" key={index}>

                                <div className="service-icon">
                                    {service.icon}
                                </div>

                                <h3>{service.title}</h3>
                                <p>{service.description}</p>

                                <a href="#features" className="service-link">
                                    {t("learnMore")}
                                    <ArrowRight size={16} />
                                </a>

                            </div>
                        ))}
                    </div>

                </div>
            </section>

            {/* STEPS SECTION */}
            <section className="steps-section">
                <div className="home-container">

                    <div className="section-heading">
                        <span className="section-tag">
                            {t("howItWorks")}
                        </span>

                        <h2>
                            {t("fourSimpleSteps")}
                            <span>{t("toGetStarted")}</span>
                        </h2>

                        <p>
                            {t("stepsDescription")}
                        </p>
                    </div>

                    <div className="steps-grid">
                        {steps.map((step, index) => (
                            <div className="step-card" key={index}>

                                <span className="step-number">
                                    {step.number}
                                </span>

                                <h3>{step.title}</h3>
                                <p>{step.description}</p>

                            </div>
                        ))}
                    </div>

                </div>
            </section>

            {/* FEATURES / CTA SECTION */}
            <section className="features-section" id="features">
                <div className="home-container features-layout">

                    <div className="features-content">
                        <span className="section-tag light-tag">
                            {t("whyChooseMilkCare")}
                        </span>

                        <h2>
                            {t("manageYourMilk")}
                            <br />
                            {t("withoutHassle")}
                        </h2>

                        <p>
                            {t("featuresDescription")}
                        </p>

                        <Link to="/register" className="light-btn">
                            {t("exploreDashboard")}
                            <ArrowRight size={17} />
                        </Link>
                    </div>

                    <div className="features-list">
                        {features.map((feature, index) => (
                            <div className="feature-item" key={index}>
                                <CheckCircle2 size={21} />
                                <span>{feature}</span>
                            </div>
                        ))}
                    </div>

                </div>
            </section>

            {/* CONTACT SECTION */}
            <section
                className="contact-section"
                id="contact"
                style={{ scrollMarginTop: "100px" }}
            >
                <div className="home-container contact-layout">

                    {/* Contact Information */}
                    <div className="contact-info">

                        <span className="section-tag">
                            {t("contactUs")}
                        </span>

                        <h2>
                            {t("getIn")}
                            <span>{t("touchWithUs")}</span>
                        </h2>

                        <p>
                            {t("contactDescription")}
                        </p>

                        <div className="contact-detail">
                            <div className="contact-icon">
                                <Phone size={18} />
                            </div>
                            <div>
                                <strong>{t("phoneSupport")}</strong>
                                <span>{t("contactSupportTeam")}</span>
                            </div>
                        </div>

                        <div className="contact-detail">
                            <div className="contact-icon">
                                <Mail size={18} />
                            </div>
                            <div>
                                <strong>{t("emailSupport")}</strong>
                                <span>{t("sendQueries")}</span>
                            </div>
                        </div>

                        <div className="contact-detail">
                            <div className="contact-icon">
                                <MapPin size={18} />
                            </div>
                            <div>
                                <strong>{t("ourLocation")}</strong>
                                <span>{t("gujaratIndia")}</span>
                            </div>
                        </div>

                    </div>

                    {/* Contact Form */}
                    <div className="contact-form-card">

                        <div className="contact-form-heading">
                            <h3>{t("sendMessage")}</h3>
                            <p>{t("hearFromYou")}</p>
                        </div>

                        <form onSubmit={(e) => e.preventDefault()}>

                            <div className="contact-input-group">
                                <label>{t("fullName")}</label>
                                <input
                                    type="text"
                                    placeholder={t("yourFullName")}
                                    required
                                />
                            </div>

                            <div className="contact-input-group">
                                <label>{t("emailAddress")}</label>
                                <input
                                    type="email"
                                    placeholder={t("yourEmailAddress")}
                                    required
                                />
                            </div>

                            <div className="contact-input-group">
                                <label>{t("message")}</label>
                                <textarea
                                    placeholder={t("writeYourMessage")}
                                    rows="3"
                                    required
                                ></textarea>
                            </div>

                            <button type="submit">
                                {t("sendMessage")}
                                <ArrowRight size={16} />
                            </button>

                        </form>
                    </div>

                </div>
            </section>

        </main>
    );
}

export default Home;
