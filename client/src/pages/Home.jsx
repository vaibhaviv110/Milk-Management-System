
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

import "./Home.css";

function Home() {

    // Contact section scroll handling
    const location = useLocation();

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
            title: "Fresh Milk Delivery",
            description: "Get your daily fresh milk delivery with easy and reliable service."
        },
        {
            icon: <Droplets />,
            title: "Daily Milk Tracking",
            description: "Track your morning and evening milk quantity every day."
        },
        {
            icon: <Calculator />,
            title: "Monthly Billing",
            description: "View your monthly milk usage and automatically calculated bills."
        },
        {
            icon: <CreditCard />,
            title: "Payment Management",
            description: "Keep your payment records organized and easy to check."
        }
    ];

    const steps = [
        {
            number: "01",
            title: "Register",
            description: "Create your MilkCare customer account."
        },
        {
            number: "02",
            title: "Get Approved",
            description: "Wait for admin approval of your account."
        },
        {
            number: "03",
            title: "Track Records",
            description: "Check your daily morning and evening milk records."
        },
        {
            number: "04",
            title: "Get Your Bill",
            description: "View your monthly bill and payment details."
        }
    ];

    const features = [
        "Daily Milk Records",
        "Morning & Evening Tracking",
        "Monthly Bill Calculation",
        "Easy Payment Records",
        "Secure Customer Account",
        "Simple Dashboard"
    ];

    return (
        <main className="home-page">

            {/* HERO SECTION */}
            <section className="hero-section" id="home">
                <div className="home-container hero-layout">

                    <div className="hero-content">
                        <span className="hero-tag">
                            <span className="tag-dot"></span>
                            SMART MILK MANAGEMENT SYSTEM
                        </span>

                        <h1>
                            Fresh Milk,
                            <br />
                            <span>Smart Living.</span>
                        </h1>

                        <p>
                            Manage your daily milk records, track monthly bills,
                            and check payment details easily with MilkCare.
                            Simple, secure and smart milk management for everyone.
                        </p>

                        <div className="hero-buttons">
                            <Link to="/register" className="primary-btn">
                                Get Started <ArrowRight size={18} />
                            </Link>

                            <a href="#about" className="secondary-btn">
                                Explore More
                            </a>
                        </div>

                        <div className="hero-stats">
                            <div>
                                <h3>100%</h3>
                                <p>Easy Tracking</p>
                            </div>
                            <div>
                                <h3>24/7</h3>
                                <p>Record Access</p>
                            </div>
                            <div>
                                <h3>Easy</h3>
                                <p>Bill Management</p>
                            </div>
                        </div>
                    </div>

                    <div className="hero-visual">
                        <div className="hero-circle"></div>

                        <div className="floating-card floating-left">
                            <Droplets size={20} />
                            <div>
                                <strong>Fresh Milk</strong>
                                <small>Daily Records</small>
                            </div>
                        </div>

                        <div className="milk-illustration">
                            <div className="milk-icon-box">
                                <Milk size={85} strokeWidth={1.4} />
                            </div>
                            <h2>MilkCare</h2>
                            <p>Fresh. Simple. Smart.</p>
                            <span className="milk-decoration"></span>
                        </div>

                        <div className="floating-card floating-right">
                            <CheckCircle2 size={20} />
                            <div>
                                <strong>Easy Billing</strong>
                                <small>Monthly Tracking</small>
                            </div>
                        </div>
                    </div>

                </div>
            </section>


            {/* ABOUT SECTION */}
            <section className="about-section" id="about">
                <div className="home-container about-content">

                    <span className="section-tag">ABOUT MILKCARE</span>

                    <h2>
                        Making Milk Management
                        <span> Simple & Smart</span>
                    </h2>

                    <p>
                        MilkCare is a simple milk management platform designed
                        to make daily milk records and monthly billing easier.
                        Customers can view their milk usage, check bills and
                        manage payment information in one place.
                    </p>

                    <div className="about-points">
                        <div>
                            <CheckCircle2 />
                            <span>Easy customer account access</span>
                        </div>
                        <div>
                            <CheckCircle2 />
                            <span>Accurate daily milk records</span>
                        </div>
                        <div>
                            <CheckCircle2 />
                            <span>Automatic monthly billing</span>
                        </div>
                    </div>

                </div>
            </section>


            {/* SERVICES SECTION */}
            <section className="services-section" id="services">
                <div className="home-container">

                    <div className="section-heading">
                        <span className="section-tag">OUR SERVICES</span>

                        <h2>
                            Everything You Need,
                            <span> In One Place</span>
                        </h2>

                        <p>
                            Smart features to make your daily milk management easy.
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
                                    Learn More <ArrowRight size={16} />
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
                        <span className="section-tag">HOW IT WORKS</span>

                        <h2>
                            Four Simple Steps
                            <span> To Get Started</span>
                        </h2>

                        <p>
                            Start managing your milk records in just a few steps.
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
                            WHY CHOOSE MILKCARE?
                        </span>

                        <h2>
                            Manage Your Milk
                            <br />
                            Without Any Hassle.
                        </h2>

                        <p>
                            Everything you need to manage your milk account
                            is available in one simple and easy-to-use platform.
                        </p>

                        <Link to="/register" className="light-btn">
                            Explore Your Dashboard <ArrowRight size={17} />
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

                        <span className="section-tag">CONTACT US</span>

                        <h2>
                            Get In <span>Touch With Us!</span>
                        </h2>

                        <p>
                            Have questions about MilkCare? We are happy to help you.
                        </p>

                        <div className="contact-detail">
                            <div className="contact-icon">
                                <Phone size={18} />
                            </div>
                            <div>
                                <strong>Phone Support </strong>
                                <span> Contact our support team</span>
                            </div>
                        </div>

                        <div className="contact-detail">
                            <div className="contact-icon">
                                <Mail size={18} />
                            </div>
                            <div>
                                <strong>Email Support </strong>
                                <span> Send us your queries</span>
                            </div>
                        </div>

                        <div className="contact-detail">
                            <div className="contact-icon">
                                <MapPin size={18} />
                            </div>
                            <div>
                                <strong>Our Location </strong>
                                <span> Gujarat, India</span>
                            </div>
                        </div>

                    </div>

                    {/* Small Contact Form */}
                    <div className="contact-form-card">

                        <div className="contact-form-heading">
                            <h3>Send a Message</h3>
                            <p>We would love to hear from you.</p>
                        </div>

                        <form onSubmit={(e) => e.preventDefault()}>

                            <div className="contact-input-group">
                                <label>Full Name</label>
                                <input
                                    type="text"
                                    placeholder="Your full name"
                                    required
                                />
                            </div>

                            <div className="contact-input-group">
                                <label>Email Address</label>
                                <input
                                    type="email"
                                    placeholder="Your email address"
                                    required
                                />
                            </div>

                            <div className="contact-input-group">
                                <label>Message</label>
                                <textarea
                                    placeholder="Write your message..."
                                    rows="3"
                                    required
                                ></textarea>
                            </div>

                            <button type="submit">
                                Send Message <ArrowRight size={16} />
                            </button>

                        </form>
                    </div>

                </div>
            </section>

        </main>
    );
}

export default Home;
