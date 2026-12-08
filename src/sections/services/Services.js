import React from 'react';
import {
    FaArrowRight,
    FaShieldAlt,
    FaCheckCircle,
    FaUsers,
    FaMapMarkerAlt
} from 'react-icons/fa';

import data from './data';
import './services.css';

const Services = () => {
    return (
        <section id="services">

            {/* HERO SECTION */}

            <div className="services-hero">
                <div className="services-hero-content">

                    <div className="services-label">
                        OUR SERVICES
                    </div>

                    <h2>
                        Comprehensive
                        <span>Construction Services</span>
                    </h2>

                    <p>
                        AXIUM provides residential and commercial
                        general contracting services throughout
                        Los Angeles, from ground-up construction
                        to additions, remodeling, and custom builds.
                    </p>

                    <a href="#contact" className="services-quote">
                        Request a Quote <FaArrowRight />
                    </a>

                </div>
            </div>

            {/* SERVICE CARDS */}

            <div className="services-container">

                <div className="services-grid">

                    {data.map((item) => (
                        <article
                            key={item.id}
                            className="axium-service-card"
                        >

                            <img
                                src={item.image}
                                alt={item.title}
                                loading="lazy"
                            />

                            <div className="axium-service-details">

                                <div className="axium-service-icon">
                                    {item.icon}
                                </div>

                                <h3>{item.title}</h3>

                                <p>{item.desc}</p>

                                <a
                                    href="#contact"
                                    className="services-learn-more"
                                >
                                    Learn More <FaArrowRight />
                                </a>

                            </div>

                        </article>
                    ))}

                </div>

                {/* BOTTOM FEATURES */}

                <div className="services-features">

                    <div className="services-feature">
                        <FaShieldAlt />
                        <div>
                            <h4>Safety & Integrity</h4>
                            <p>Responsible construction practices</p>
                        </div>
                    </div>

                    <div className="services-feature">
                        <FaCheckCircle />
                        <div>
                            <h4>Quality Workmanship</h4>
                            <p>Built to code and built to last</p>
                        </div>
                    </div>

                    <div className="services-feature">
                        <FaUsers />
                        <div>
                            <h4>Experienced Team</h4>
                            <p>Professional project coordination</p>
                        </div>
                    </div>

                    <div className="services-feature">
                        <FaMapMarkerAlt />
                        <div>
                            <h4>Serving Los Angeles</h4>
                            <p>Residential & commercial projects</p>
                        </div>
                    </div>

                </div>

            </div>

        </section>
    );
};

export default Services;
