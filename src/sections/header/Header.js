import React from 'react';
import {
  FaHardHat,
  FaTools,
  FaHome,
  FaBuilding
} from 'react-icons/fa';

import {
  FiArrowRight,
  FiMapPin,
  FiCheckCircle
} from 'react-icons/fi';

import './header.css';

const homeServices = [
  {
    id: 1,
    icon: <FaHardHat />,
    title: 'New Construction',
    description:
      'Ground-up construction and custom builds with quality at every stage.'
  },
  {
    id: 2,
    icon: <FaTools />,
    title: 'Remodeling',
    description:
      'Transforming existing spaces with modern design and functionality.'
  },
  {
    id: 3,
    icon: <FaHome />,
    title: 'Additions & ADUs',
    description:
      'Expanding your property with thoughtfully constructed living spaces.'
  },
  {
    id: 4,
    icon: <FaBuilding />,
    title: 'Commercial',
    description:
      'Professional construction solutions for businesses and property owners.'
  }
];

const Header = () => {
  return (
    <header id="home">

      {/* HERO SECTION */}

      <div className="axium-home-hero">

        <div className="home-hero-inner">

          <div className="home-hero-content">

            <div className="home-eyebrow">
              <span />
              AXIUM GENERAL CONTRACTING
            </div>

            <h1>
              Built With Precision.
              <br />
              <span>Designed to Last.</span>
            </h1>

            <p className="home-hero-description">
              From initial concept to final construction,
              we bring residential and commercial projects
              to life with craftsmanship, integrity, and
              attention to detail.
            </p>

            <div className="axium-home-buttons">

              <a
                href="#contact"
                className="home-quote-btn"
              >
                Request a Quote
                <FiArrowRight />
              </a>

              <a
                href="#projects"
                className="home-projects-btn"
              >
                View Projects
              </a>

            </div>

            <div className="home-hero-details">

              <span>
                <FiCheckCircle />
                Licensed General Contractor
              </span>

              <span>
                <FiMapPin />
                Greater Los Angeles
              </span>

            </div>

          </div>

        </div>

      </div>

      {/* SERVICES PREVIEW */}

      <div className="home-services">

        <div className="home-services-inner">

          <div className="home-services-heading">

            <div className="home-services-label">
              OUR EXPERTISE
            </div>

            <h2>
              Your Vision.
              <span> Our Expertise.</span>
            </h2>

            <p>
              Comprehensive construction solutions
              tailored to your property, your needs,
              and your vision.
            </p>

          </div>

          <div className="home-services-grid">

            {homeServices.map((service) => (

              <article
                className="home-service-card"
                key={service.id}
              >

                <div className="home-service-icon">
                  {service.icon}
                </div>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <a
                  href="#services"
                  className="home-service-link"
                >
                  Explore Services
                  <FiArrowRight />
                </a>

              </article>

            ))}

          </div>

        </div>

      </div>

    </header>
  );
};

export default Header;