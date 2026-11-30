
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

import "./About.css";

function About() {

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
            title: "Trusted Service",
            description: "Reliable and transparent milk management for every customer."
        },
        {
            icon: <ClipboardList />,
            title: "Daily Milk Records",
            description: "Easy tracking of morning and evening milk records."
        },
        {
            icon: <Calculator />,
            title: "Accurate Monthly Bills",
            description: "Get clear and accurate monthly bill calculations."
        },
        {
            icon: <Heart />,
            title: "Customer Support",
            description: "We care about our customers and their satisfaction."
        }
    ];

    const services = [
        {
            icon: <Droplets />,
            title: "Fresh Milk Supply",
            description: "Daily milk supply with convenient morning and evening records."
        },
        {
            icon: <ClipboardList />,
            title: "Milk Record Management",
            description: "Keep all your daily milk consumption records organized."
        },
        {
            icon: <Calculator />,
            title: "Monthly Bill Management",
            description: "View your monthly milk quantity and total bill easily."
        },
        {
            icon: <Users />,
            title: "Customer Management",
            description: "A simple and organized customer registration system."
        }
    ];

    return (
        <div className="about-page">

            {/* Hero Section */}
            <section className="about-hero">
                <div className="about-hero-content">
                    <span className="about-tag">
                        <Milk size={17} /> ABOUT MILKCARE
                    </span>

                    <h1>
                        Making Milk Management
                        <span> Simple & Smart</span>
                    </h1>

                    <p>
                        Welcome to MilkCare! We make daily milk records,
                        customer management and monthly billing simple,
                        transparent and convenient.
                    </p>

                    {!isLoggedIn && (
                        <Link to="/register" className="about-primary-btn">
                            Join MilkCare <ArrowRight size={19} />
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
                            <strong>Smart Management</strong>
                            <small>Simple & Reliable</small>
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
                    <span className="section-label">WHO WE ARE</span>
                    <h2>
                        Welcome to <span>MilkCare</span>
                    </h2>

                    <p>
                        MilkCare is a smart milk management platform designed
                        to make daily milk services easier for customers and
                        milk suppliers.
                    </p>

                    <p>
                        Our platform helps customers check their daily milk
                        records, monthly bills and account details in one place.
                        We focus on accuracy, transparency and convenience.
                    </p>

                    <div className="about-check-list">
                        <p><CheckCircle2 /> Easy milk record tracking</p>
                        <p><CheckCircle2 /> Transparent monthly billing</p>
                        <p><CheckCircle2 /> Simple customer experience</p>
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="about-mission section-padding">
                <div className="about-section-heading">
                    <span className="section-label">OUR PURPOSE</span>
                    <h2>Our Mission & Vision</h2>
                    <p>Our goal is to make milk management simple and reliable.</p>
                </div>

                <div className="mission-grid">
                    <div className="mission-card">
                        <div className="mission-icon">
                            <Target size={32} />
                        </div>
                        <h3>Our Mission</h3>
                        <p>
                            To provide an easy and transparent milk management
                            system where customers can track their daily milk
                            usage and monthly bills without confusion.
                        </p>
                    </div>

                    <div className="mission-card vision-card">
                        <div className="mission-icon">
                            <Eye size={32} />
                        </div>
                        <h3>Our Vision</h3>
                        <p>
                            To create a smarter and more organized milk
                            management experience through technology,
                            accuracy and customer satisfaction.
                        </p>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="about-features section-padding">
                <div className="about-section-heading">
                    <span className="section-label">WHY MILKCARE?</span>
                    <h2>Why Choose MilkCare?</h2>
                    <p>Everything you need for easy milk management.</p>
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
                    <span className="section-label">WHAT WE OFFER</span>
                    <h2>Our Services</h2>
                    <p>
                        Smart services designed to make everyday milk management easier.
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
                        <span>JOIN OUR MILKCARE FAMILY</span>
                        <h2>Ready for Smarter Milk Management?</h2>
                        <p>
                            Create your MilkCare account and manage your milk
                            records with ease.
                        </p>
                    </div>

                    <Link to="/register" className="about-cta-btn">
                        Register Now <ArrowRight size={19} />
                    </Link>
                </section>
            )}

        </div>
    );
}

export default About;
