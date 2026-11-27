
"use client";

import { useState } from "react";
import Link from "next/link";

const solutions = [
  {
    title: "Smarter Energy",
    description: "Explore better energy choices",
    href: "/services",
  },
  {
    title: "Solar Solutions",
    description: "Discover renewable energy",
    href: "/solar",
  },
  {
    title: "Electricity",
    description: "Explore electricity options",
    href: "/electricity",
  },
  {
    title: "Gas",
    description: "Understand your gas options",
    href: "/gas",
  },
  {
    title: "Water",
    description: "Explore water solutions",
    href: "/water",
  },
  {
    title: "Broadband",
    description: "Discover connectivity options",
    href: "/broadband",
  },
  {
    title: "Electric Mobility",
    description: "Explore EV charging",
    href: "/ev-charging",
  },
  {
    title: "Energy Efficiency",
    description: "Make energy work smarter",
    href: "/energy-efficiency",
  },
];

const insights = [
  { title: "Renewable Energy", href: "/#insights" },
  { title: "Smart Technology", href: "/#insights" },
  { title: "Sustainable Living", href: "/#insights" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState("");

  const closeMenus = () => {
    setMenuOpen(false);
    setActiveDropdown("");
  };

  const toggleDropdown = (name) => {
    setActiveDropdown((current) =>
      current === name ? "" : name
    );
  };

  return (
    <>
      <div className="evergreen-announcement">
        <div className="evergreen-nav-container announcement-inner">
          <span>
            GOOD ENERGY. SMARTER CHOICES. A BETTER TOMORROW.
          </span>

          <Link href="/#about" onClick={closeMenus}>
            Discover our approach <span>↗</span>
          </Link>
        </div>
      </div>

      <header className="evergreen-header">
        <div className="evergreen-nav-container evergreen-nav-inner">

          <Link
            href="/"
            className="evergreen-brand"
            aria-label="Evergreen home"
            onClick={closeMenus}
          >
            <span className="evergreen-brand-symbol">e</span>

            <span className="evergreen-brand-text">
              EVERGREEN
              <small>ENERGY &amp; SOLUTIONS</small>
            </span>
          </Link>

          <button
            className="evergreen-mobile-toggle"
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={
              menuOpen ? "Close navigation" : "Open navigation"
            }
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          <nav
            className={`evergreen-nav-links ${
              menuOpen ? "mobile-open" : ""
            }`}
            aria-label="Main navigation"
          >

            {/* SOLUTIONS DROPDOWN */}

            <div className="evergreen-nav-item">

              <button
                type="button"
                className="evergreen-nav-link"
                onClick={() => toggleDropdown("solutions")}
                aria-expanded={activeDropdown === "solutions"}
              >
                Our Solutions
                <span className="evergreen-chevron">⌄</span>
              </button>

              <div
                className={`evergreen-dropdown ${
                  activeDropdown === "solutions"
                    ? "dropdown-open"
                    : ""
                }`}
              >
                <div className="evergreen-dropdown-heading">
                  <span>EXPLORE OUR SOLUTIONS</span>
                  <p>Discover smarter ways to move forward.</p>
                </div>

                <div className="evergreen-dropdown-grid">

                  {solutions.map((item) => (
                    <Link
                      href={item.href}
                      key={item.title}
                      className="evergreen-dropdown-link"
                      onClick={closeMenus}
                    >
                      <span>
                        <strong>{item.title}</strong>
                        <small>{item.description}</small>
                      </span>

                      <span className="dropdown-arrow">↗</span>
                    </Link>
                  ))}

                </div>
              </div>
            </div>

            {/* ABOUT */}

            <Link
              href="/#about"
              className="evergreen-nav-link"
              onClick={closeMenus}
            >
              About Us
            </Link>

            {/* WHY EVERGREEN */}

            <Link
              href="/#difference"
              className="evergreen-nav-link"
              onClick={closeMenus}
            >
              Why Evergreen
            </Link>

            {/* INSIGHTS DROPDOWN */}

            <div className="evergreen-nav-item">

              <button
                type="button"
                className="evergreen-nav-link"
                onClick={() => toggleDropdown("insights")}
                aria-expanded={activeDropdown === "insights"}
              >
                Insights
                <span className="evergreen-chevron">⌄</span>
              </button>

              <div
                className={`evergreen-dropdown evergreen-insights-dropdown ${
                  activeDropdown === "insights"
                    ? "dropdown-open"
                    : ""
                }`}
              >
                <div className="evergreen-dropdown-heading">
                  <span>IDEAS &amp; INSPIRATION</span>
                  <p>
                    Learn more about a changing energy world.
                  </p>
                </div>

                {insights.map((item) => (
                  <Link
                    href={item.href}
                    key={item.title}
                    className="evergreen-simple-link"
                    onClick={closeMenus}
                  >
                    {item.title}
                    <span>↗</span>
                  </Link>
                ))}

              </div>
            </div>

            {/* MOBILE CONTACT */}

            <Link
              href="/#contact"
              className="evergreen-mobile-contact"
              onClick={closeMenus}
            >
              Let's talk ↗
            </Link>

          </nav>

          {/* DESKTOP CONTACT */}

          <Link
            href="/#contact"
            className="evergreen-nav-cta"
            onClick={closeMenus}
          >
            Let's talk <span>↗</span>
          </Link>

        </div>
      </header>
    </>
  );
}
