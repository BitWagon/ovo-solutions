
import Link from "next/link";
import "./about.css";

const values = [
  {
    number: "01",
    title: "A clearer perspective",
    description:
      "We believe understanding your options is the first step towards making confident energy decisions.",
  },
  {
    number: "02",
    title: "Smarter choices",
    description:
      "We help make complex energy and technology topics easier to understand, compare and explore.",
  },
  {
    number: "03",
    title: "A better tomorrow",
    description:
      "We encourage practical thinking and more sustainable approaches for homes and businesses.",
  },
];

const areas = [
  {
    title: "Energy",
    description:
      "Explore electricity, gas and smarter ways to understand your energy requirements.",
    href: "/electricity",
  },
  {
    title: "Renewable solutions",
    description:
      "Discover solar energy and opportunities to move towards a more sustainable future.",
    href: "/solar",
  },
  {
    title: "Connectivity",
    description:
      "Explore broadband and connectivity options that help keep you connected.",
    href: "/broadband",
  },
  {
    title: "Future mobility",
    description:
      "Learn more about electric vehicle charging and changing transport needs.",
    href: "/ev-charging",
  },
];

export default function AboutPage() {
  return (
    <main className="about-page">
      {/* HERO */}
      <section className="about-hero">
        <div className="about-hero-overlay" />

        <div className="about-container about-hero-content">
          <span className="about-eyebrow">
            <span className="about-eyebrow-line" />
            GET TO KNOW EVERGREEN
          </span>

          <h1>
            A fresh perspective.
            <br />
            <span>A brighter future.</span>
          </h1>

          <p>
            Discover Evergreen Energy & Solutions and our approach
            to smarter choices, better information and a more
            sustainable tomorrow.
          </p>

          <Link href="/#services" className="about-primary-button">
            Explore our solutions <span>↗</span>
          </Link>
        </div>

        <div className="about-hero-bottom">
          <span>ENERGY</span>
          <span>TECHNOLOGY</span>
          <span>SUSTAINABILITY</span>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="about-intro">
        <div className="about-container about-intro-grid">
          <div>
            <span className="about-section-label">WHO WE ARE</span>

            <h2>
              Looking at energy
              <br />
              <span>differently.</span>
            </h2>
          </div>

          <div className="about-intro-copy">
            <p>
              At Evergreen Energy & Solutions, we believe a better
              future starts with better information and smarter
              decisions.
            </p>

            <p>
              The worlds of energy, technology and connectivity are
              constantly changing. Our aim is to make these subjects
              easier to understand and help people explore the
              options available to them.
            </p>

            <p>
              We bring together useful information and practical
              perspectives to support more informed choices for
              homes and businesses.
            </p>
          </div>
        </div>
      </section>

      {/* IMAGE AND MESSAGE */}
      <section className="about-story">
        <div className="about-story-image" />

        <div className="about-story-content">
          <span className="about-section-label">
            OUR PERSPECTIVE
          </span>

          <h2>
            Better decisions
            <br />
            begin with
            <br />
            <span>better understanding.</span>
          </h2>

          <p>
            We want to make exploring energy and connected
            solutions feel simpler. Clear information, thoughtful
            guidance and a forward-looking mindset are at the heart
            of our approach.
          </p>

          <Link href="/#contact" className="about-text-link">
            Start a conversation <span>↗</span>
          </Link>
        </div>
      </section>

      {/* OUR VALUES */}
      <section className="about-values">
        <div className="about-container">
          <div className="about-section-heading">
            <span className="about-section-label">WHAT MATTERS TO US</span>

            <h2>
              The thinking behind
              <br />
              <span>everything we do.</span>
            </h2>

            <p>
              Our approach is built around three simple principles
              that shape how we communicate and help people explore
              their options.
            </p>
          </div>

          <div className="about-values-grid">
            {values.map((value, index) => (
              <article
                className={`about-value-card about-value-card-${index + 1}`}
                key={value.number}
              >
                <span className="about-card-number">
                  {value.number}
                </span>

                <div className="about-card-decoration">
                  0{index + 1}
                </div>

                <div>
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SOLUTIONS */}
      <section className="about-areas">
        <div className="about-container">
          <div className="about-areas-heading">
            <div>
              <span className="about-section-label">
                WHAT WE EXPLORE
              </span>

              <h2>
                Ideas for a
                <br />
                <span>changing world.</span>
              </h2>
            </div>

            <p>
              From everyday energy choices to emerging technology,
              explore the areas that are helping shape tomorrow.
            </p>
          </div>

          <div className="about-areas-grid">
            {areas.map((area, index) => (
              <Link
                href={area.href}
                className="about-area-card"
                key={area.title}
              >
                <span className="about-area-number">
                  0{index + 1}
                </span>

                <h3>{area.title}</h3>

                <p>{area.description}</p>

                <span className="about-area-arrow">↗</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="about-cta">
        <div className="about-container about-cta-inner">
          <span className="about-section-label">
            THE FUTURE STARTS WITH A CONVERSATION
          </span>

          <h2>
            Good energy.
            <br />
            <span>Smarter choices.</span>
          </h2>

          <p>
            Have a question or want to explore your options?
            We would be happy to hear from you.
          </p>

          <Link href="/#contact" className="about-cta-button">
            Let's talk <span>↗</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
