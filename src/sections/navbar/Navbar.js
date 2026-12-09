import React, { useState, useEffect } from "react";
import Logo from "../../assets/logo6.PNG";
import { FiMenu, FiX, FiArrowRight } from "react-icons/fi";
import data from "./data";
import "./navbar.css";

function Navbar() {
  const [activeSection, setActiveSection] = useState("#home");
  const [menuOpen, setMenuOpen] = useState(false);

  // Detect the current section while scrolling
  useEffect(() => {
    const handleScroll = () => {
      const navbar = document.querySelector(".axium-navbar");
      const offset = (navbar?.offsetHeight || 64) + 20;

      let currentSection = "#home";

      data.forEach((item) => {
        const section = document.querySelector(item.link);

        if (
          section &&
          section.getBoundingClientRect().top <= offset
        ) {
          currentSection = item.link;
        }
      });

      // Highlight Contact when reaching the bottom
      if (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 5
      ) {
        currentSection = "#contact";
      }

      setActiveSection(currentSection);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  // Handle navigation clicks
  const handleNavigation = (link) => {
    setActiveSection(link);
    setMenuOpen(false);
  };

  // Close mobile menu with Escape
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <nav
      className="axium-navbar"
      aria-label="Main navigation"
    >
      <div className="nav-container">

        {/* AXIUM LOGO */}
        <a
          href="#home"
          className="nav-logo"
          onClick={() => handleNavigation("#home")}
        >
          <img
            src={Logo}
            alt="AXIUM General Contracting"
          />
        </a>

        {/* NAVIGATION LINKS */}
        <ul
          id="axium-nav-menu"
          className={`nav-menu ${menuOpen ? "open" : ""}`}
        >
          {data.map((item) => (
            <li key={item.id}>
              <a
                href={item.link}
                className={
                  activeSection === item.link
                    ? "nav-link active"
                    : "nav-link"
                }
                aria-current={
                  activeSection === item.link
                    ? "location"
                    : undefined
                }
                onClick={() => handleNavigation(item.link)}
              >
                {item.title}
              </a>
            </li>
          ))}

          {/* MOBILE QUOTE BUTTON */}
          <li className="nav-mobile-quote">
            <a
              href="#contact"
              className="nav-quote-btn"
              onClick={() => handleNavigation("#contact")}
            >
              Request a Quote <FiArrowRight />
            </a>
          </li>
        </ul>

        {/* DESKTOP QUOTE BUTTON */}
        <a
          href="#contact"
          className="nav-quote-btn nav-desktop-quote"
          onClick={() => handleNavigation("#contact")}
        >
          Request a Quote <FiArrowRight />
        </a>

        {/* MOBILE MENU TOGGLE */}
        <button
          type="button"
          className="nav-toggle"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="axium-nav-menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>

      </div>
    </nav>
  );
}

export default Navbar;