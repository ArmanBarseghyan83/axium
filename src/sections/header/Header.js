import React, { useEffect } from "react";
import {
  FaHardHat,
  FaTools,
  FaHome,
  FaBuilding,
} from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";
import AOS from "aos";
import "aos/dist/aos.css";
import "./header.css";

const homeServices = [
  {
    id: 1,
    icon: <FaHardHat />,
    title: "New Construction",
    description: "Ground-up construction and custom builds.",
  },
  {
    id: 2,
    icon: <FaTools />,
    title: "Remodeling",
    description: "Transforming residential and commercial spaces.",
  },
  {
    id: 3,
    icon: <FaHome />,
    title: "Additions & ADUs",
    description: "Creating more space and functionality.",
  },
  {
    id: 4,
    icon: <FaBuilding />,
    title: "Commercial",
    description: "Construction for businesses and property owners.",
  },
];

const Header = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <header id="home">

      {/* HERO SECTION */}

      <div className="axium-home-hero">
        <div className="axium-home-content">

          <div className="home-eyebrow">
            LOS ANGELES GENERAL CONTRACTING
          </div>

          <h1>
            Built with Precision.
            <span>Designed to Last.</span>
          </h1>

          <p className="home-description">
            AXIUM General Contracting provides residential
            and commercial construction, remodeling,
            additions, and custom builds throughout
            Los Angeles.
          </p>

          <div className="axium-home-buttons">
            <a href="#contact" className="home-quote-btn">
              Request a Quote <FiArrowRight />
            </a>

            <a href="#projects" className="home-projects-btn">
              View Projects
            </a>
          </div>

        </div>
      </div>

      {/* WHITE SERVICES SECTION */}

      <div className="home-services-section">

        <div className="home-services-heading">
          <span>EXPERTISE YOU CAN BUILD ON</span>

          <h2>From Vision to Reality</h2>

          <p>
            Comprehensive construction solutions
            tailored to your project.
          </p>
        </div>

        <div className="home-services-grid">
          {homeServices.map((service) => (
            <a
              href="#services"
              className="home-service-card"
              key={service.id}
            >
              <div className="home-service-icon">
                {service.icon}
              </div>

              <h3>{service.title}</h3>

              <p>{service.description}</p>

              <span className="home-service-link">
                Explore Services <FiArrowRight />
              </span>
            </a>
          ))}
        </div>

      </div>
    </header>
  );
};

export default Header;