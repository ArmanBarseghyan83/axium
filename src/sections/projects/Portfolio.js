
import React, { useState } from 'react';
import { FiArrowRight } from 'react-icons/fi';
import data from './data';
import './portfolio.css';

const categories = [
  'All Projects',
  'New Construction',
  'Additions & ADUs',
  'Remodels',
  'Commercial',
];

const Portfolio = () => {
  const [activeCategory, setActiveCategory] =
    useState('All Projects');

  const filteredProjects =
    activeCategory === 'All Projects'
      ? data
      : data.filter(
          (project) => project.category === activeCategory
        );

  return (
    <section id="projects">

      {/* PROJECTS HERO */}

      <div className="projects-hero">
        <div className="projects-hero-content" data-aos="fade-in">

          <div className="projects-label">
            OUR PROJECTS
          </div>

          <h2>
            Recent <span>Projects</span>
          </h2>

          <p>
            Explore residential and commercial construction,
            remodeling, additions, and ADU project examples
            across our range of services in Los Angeles.
          </p>

          <div className="projects-hero-cta">

            <a
              href="#projects-gallery"
              className="projects-btn projects-btn-primary"
              onClick={() => setActiveCategory('All Projects')}
            >
              View All Projects <FiArrowRight />
            </a>

            <a
              href="#contact"
              className="projects-btn projects-btn-outline"
            >
              Get a Free Estimate
            </a>

          </div>
        </div>
      </div>

      {/* PROJECTS GALLERY */}

      <div
        id="projects-gallery"
        className="projects-gallery"
      >

        {/* CATEGORY BUTTONS */}

        <div className="projects-categories" data-aos="fade-in">

          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              className={`projects-category-btn ${
                activeCategory === category ? 'active' : ''
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}

        </div>

        <p className="projects-gallery-note">
          Illustrative project images
        </p>

        {/* PROJECT CARDS */}

        <div
          className={`projects-grid ${
            activeCategory === 'All Projects'
              ? 'projects-grid-featured'
              : ''
          }`}
        >

          {filteredProjects.map((project) => {
            const Icon = project.icon;

            return (
              <article
                key={project.id}
                data-aos="fade-in"
                className={`project-card ${
                  project.featured &&
                  activeCategory === 'All Projects'
                    ? 'project-featured'
                    : ''
                }`}
              >

                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                />

                <div className="project-overlay">

                  <div
                    className="project-icon"
                    aria-hidden="true"
                  >
                    <Icon />
                  </div>

                  <div className="project-info">
                    <h3>{project.title}</h3>
                    <p>{project.type}</p>
                  </div>

                </div>

              </article>
            );
          })}

        </div>

        {filteredProjects.length === 0 && (
          <p className="projects-empty">
            More projects coming soon.
          </p>
        )}

      </div>

    </section>
  );
};

export default Portfolio;
