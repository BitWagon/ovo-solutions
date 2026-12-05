
"use client";

import { useState } from "react";

const services = [
  {
    number: "01",
    icon: "⚡",
    title: "Smarter Energy",
    description:
      "Explore smarter ways to understand, manage and make better use of your energy.",
    link: "#contact",
    color: "green",
  },
  {
    number: "02",
    icon: "☀️",
    title: "Solar Solutions",
    description:
      "Discover how solar technology can help you move towards a cleaner energy future.",
    link: "#contact",
    color: "cream",
  },
  {
    number: "03",
    icon: "🚗",
    title: "Electric Mobility",
    description:
      "Explore electric vehicle charging and the future of cleaner transportation.",
    link: "#contact",
    color: "mint",
  },
  {
    number: "04",
    icon: "🏡",
    title: "Energy Efficiency",
    description:
      "Find practical solutions to improve efficiency and reduce unnecessary energy use.",
    link: "#contact",
    color: "dark",
  },
];

const benefits = [
  {
    icon: "✳",
    title: "A smarter approach",
    description:
      "We make complex energy topics easier to understand, helping you explore the right options.",
  },
  {
    icon: "⌁",
    title: "Built around your needs",
    description:
      "Explore solutions with a focus on your property, priorities and long-term goals.",
  },
  {
    icon: "↗",
    title: "Looking ahead",
    description:
      "Discover modern technologies and practical ideas for a more sustainable future.",
  },
];

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      {/* Announcement bar */}
      <div className="announcement">
        <span>GOOD ENERGY. SMARTER CHOICES. A BETTER TOMORROW.</span>
        <a href="#about">
          Discover our approach <span>↗</span>
        </a>
      </div>

      {/* Navigation */}
      <header className="site-header">
        <div className="nav-container">
          <a href="#" className="brand" aria-label="OVO Solutions home">
            <span className="brand-symbol">O</span>
            <span>
              	OVO SOLUTIONS
              <small>ENERGY & SOLUTIONS</small>
            </span>
          </a>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          <nav className={menuOpen ? "nav-links open" : "nav-links"}>
            <a href="#services" onClick={closeMenu}>Our solutions</a>
            <a href="#about" onClick={closeMenu}>About us</a>
            <a href="#difference" onClick={closeMenu}>Why OVO Solutions</a>
            <a href="#insights" onClick={closeMenu}>Insights</a>
          </nav>

          <a href="#contact" className="nav-cta">
            Let's talk <span>↗</span>
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="hero">
        <div className="hero-image" />

        <div className="hero-overlay" />

        <div className="hero-content">
          <div className="eyebrow hero-eyebrow">
            <span className="eyebrow-line" />
            A FRESH PERSPECTIVE ON ENERGY
          </div>

          <h1>
            A brighter
            <br />
            future starts
            <br />
            <span>with better energy.</span>
          </h1>

          <p>
            Discover smarter energy solutions and forward-thinking
            technology designed to help create a more sustainable tomorrow.
          </p>

          <div className="hero-actions">
            <a href="#services" className="button button-light">
              Explore our solutions <span>↗</span>
            </a>
            <a href="#about" className="text-link hero-link">
              Get to know us <span>→</span>
            </a>
          </div>

          <div className="hero-bottom">
            <span>THINK SMARTER. LIVE BETTER.</span>
            <span>01 — 04</span>
          </div>
        </div>

        <div className="hero-note">
          <span className="note-icon">✳</span>
          <div>
            <strong>Tomorrow looks greener.</strong>
            <small>Let's make it happen together.</small>
          </div>
        </div>
      </section>

      {/* Intro / statistics */}
      <section className="intro-section" id="about">
        <div className="intro-label">
          <span className="eyebrow-line" />
          A DIFFERENT KIND OF ENERGY COMPANY
        </div>

        <div className="intro-main">
          <h2>
            Good energy is about more than power.
            <span> It's about possibilities.</span>
          </h2>

          <div className="intro-description">
            <p>
              The energy landscape is changing. We believe everyone should
              have the opportunity to understand that change and explore
              smarter ways to move forward.
            </p>
            <a href="#difference" className="dark-link">
              Discover our thinking <span>↗</span>
            </a>
          </div>
        </div>

        <div className="stat-grid">
          <div className="stat-item">
            <strong>01</strong>
            <span>Think differently</span>
          </div>
          <div className="stat-item">
            <strong>02</strong>
            <span>Explore possibilities</span>
          </div>
          <div className="stat-item">
            <strong>03</strong>
            <span>Move forward</span>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="services-section" id="services">
        <div className="section-heading">
          <div>
            <div className="eyebrow">
              <span className="eyebrow-line" />
              WHAT WE CAN EXPLORE
            </div>
            <h2>
              Solutions for a
              <br />
              <span>changing world.</span>
            </h2>
          </div>

          <p>
            From smarter energy choices to cleaner technology,
            discover ideas designed around tomorrow.
          </p>
        </div>

        <div className="service-grid">
          {services.map((service) => (
            <article
              className={`service-card ${service.color}`}
              key={service.number}
            >
              <div className="service-top">
                <span className="service-number">{service.number}</span>
                <span className="service-icon">{service.icon}</span>
              </div>

              <div className="service-bottom">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a href={service.link} aria-label={`Explore ${service.title}`}>
                  Explore solution <span>↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Difference */}
      <section className="difference-section" id="difference">
        <div className="difference-image">
          <img
            src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1100&q=85"
            alt="Wind turbines generating renewable energy"
          />
          <div className="image-caption">
            <span>THE FUTURE IS A SHARED JOURNEY</span>
            <span>✳</span>
          </div>
        </div>

        <div className="difference-content">
          <div className="eyebrow">
            <span className="eyebrow-line" />
            WHY OVO SOLUTIONS
          </div>

          <h2>
            Progress begins
            <span> with a better</span>
            <br />
            perspective.
          </h2>

          <p className="difference-intro">
            We believe a better energy future starts with
            understanding, thoughtful choices and the courage
            to explore new possibilities.
          </p>

          <div className="benefit-list">
            {benefits.map((benefit, index) => (
              <div className="benefit-item" key={benefit.title}>
                <div className="benefit-icon">{benefit.icon}</div>
                <div>
                  <span className="benefit-number">0{index + 1}</span>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Green feature section */}
      <section className="feature-section">
        <div className="feature-content">
          <div className="eyebrow feature-eyebrow">
            <span className="eyebrow-line" />
            A BETTER WAY FORWARD
          </div>

          <h2>
            Small changes.
            <br />
            <span>Meaningful impact.</span>
          </h2>

          <p>
            A more sustainable future is built one informed
            decision at a time. Explore new ideas, discover
            innovative technology and find your next step.
          </p>

          <a href="#contact" className="button button-light">
            Start exploring <span>↗</span>
          </a>
        </div>

        <div className="feature-decoration">
          <span className="decoration-circle circle-one" />
          <span className="decoration-circle circle-two" />
          <span className="decoration-circle circle-three" />
          <div className="decoration-center">O</div>
          <span className="decoration-caption">A BRIGHTER OVO TOMORROW</span>
        </div>
      </section>

      {/* Insights */}
      <section className="insights-section" id="insights">
        <div className="section-heading">
          <div>
            <div className="eyebrow">
              <span className="eyebrow-line" />
              IDEAS & INSPIRATION
            </div>
            <h2>
              A little more
              <br />
              <span>food for thought.</span>
            </h2>
          </div>

          <p>
            Discover useful ideas and perspectives about energy,
            technology and the future of sustainable living.
          </p>
        </div>

        <div className="insight-grid">
          <article className="insight-card">
            <div className="insight-image">
              <img
                src="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=900&q=85"
                alt="Solar panels in a green landscape"
              />
            </div>
            <span className="insight-category">RENEWABLE ENERGY</span>
            <h3>Getting to know the power of solar energy.</h3>
            <a href="#contact">Explore the topic <span>↗</span></a>
          </article>

          <article className="insight-card">
            <div className="insight-image">
              <img
                src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&q=85"
                alt="Modern electronic technology"
              />
            </div>
            <span className="insight-category">SMART TECHNOLOGY</span>
            <h3>How smarter technology can change the way we live.</h3>
            <a href="#contact">Explore the topic <span>↗</span></a>
          </article>

          <article className="insight-card">
            <div className="insight-image">
              <img
                src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&q=85"
                alt="Bright and efficient modern workspace"
              />
            </div>
            <span className="insight-category">BETTER LIVING</span>
            <h3>Simple ideas for a more energy-conscious lifestyle.</h3>
            <a href="#contact">Explore the topic <span>↗</span></a>
          </article>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="contact-section" id="contact">
        <div className="contact-inner">
          <div className="eyebrow contact-eyebrow">
            <span className="eyebrow-line" />
            YOUR NEXT CHAPTER STARTS HERE
          </div>

          <h2>
            Let's make
            <br />
            <span>better happen.</span>
          </h2>

          <p>
            Have a question or want to explore your options?
            We'd love to hear from you.
          </p>

          <a href="mailto:hello@example.com" className="button button-dark">
            Get in touch <span>↗</span>
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand-column">
            <a href="#" className="brand footer-brand">
              <span className="brand-symbol">O</span>
              <span>
                OVO SOLUTIONS
                <small>ENERGY & SOLUTIONS</small>
              </span>
            </a>

            <p>
              A fresh perspective on energy, technology
              and a more sustainable future.
            </p>
          </div>

          <div className="footer-column">
            <h4>EXPLORE</h4>
            <a href="#services">Our solutions</a>
            <a href="#about">About us</a>
            <a href="#difference">Why OVO Solutions</a>
            <a href="#insights">Insights</a>
          </div>

          <div className="footer-column">
            <h4>OUR SOLUTIONS</h4>
            <a href="#services">Smarter energy</a>
            <a href="#services">Solar solutions</a>
            <a href="#services">Electric mobility</a>
            <a href="#services">Energy efficiency</a>
          </div>

          <div className="footer-column">
            <h4>GET IN TOUCH</h4>
            <a href="#contact">Contact us</a>
            <a href="#contact">Explore your options</a>
            <a href="#contact">Ask a question</a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} OVO SOLUTIONS. ALL RIGHTS RESERVED.</span>
          <span>MADE FOR A BETTER TOMORROW. ✳</span>
          <a href="#">BACK TO TOP ↑</a>
        </div>
      </footer>
    </main>
  );
}
