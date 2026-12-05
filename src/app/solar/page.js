
import Link from "next/link";
import "./solar.css";

const benefits = [
  {
    number: "01",
    icon: "☀️",
    title: "Explore solar energy",
    description:
      "Discover how solar technology can help you generate cleaner energy and understand the options available.",
  },
  {
    number: "02",
    icon: "🌱",
    title: "A more sustainable future",
    description:
      "Explore renewable energy solutions that can support a more environmentally conscious lifestyle.",
  },
  {
    number: "03",
    icon: "🏡",
    title: "Solutions for your property",
    description:
      "Learn about solar possibilities for homes and businesses and find an approach that suits your needs.",
  },
];

const steps = [
  {
    number: "01",
    title: "Understand your needs",
    description:
      "Consider your property, energy usage and what you want to achieve with solar energy.",
  },
  {
    number: "02",
    title: "Explore your options",
    description:
      "Learn about solar panels, installation considerations and available solutions.",
  },
  {
    number: "03",
    title: "Make an informed choice",
    description:
      "Compare your options and decide which approach is right for your circumstances.",
  },
];

export default function SolarPage() {
  return (
    <main className="solar-page">

      <section className="solar-hero">
        <div className="solar-hero-overlay" />

        <div className="solar-hero-content">
          <span className="solar-eyebrow">
            A BRIGHTER WAY FORWARD
          </span>

          <h1>
            Harness the sun.
            <br />
            <span>Shape tomorrow.</span>
          </h1>

          <p>
            Discover solar energy solutions and explore
            smarter ways to move towards a more sustainable
            energy future.
          </p>

          <div className="solar-hero-buttons">
            <Link href="/quote" className="solar-btn-light">
              Explore your options <span>↗</span>
            </Link>

            <Link href="/#about" className="solar-btn-outline">
              Discover OVO Solutions
            </Link>
          </div>
        </div>

        <div className="solar-hero-bottom">
          <span>RENEWABLE ENERGY</span>
          <span>POWERING POSSIBILITIES</span>
        </div>
      </section>

      <section className="solar-intro section-padding">
        <div className="solar-intro-heading">
          <span className="solar-label">THE POWER OF THE SUN</span>

          <h2>
            A fresh perspective
            <br />
            on <span>solar energy.</span>
          </h2>
        </div>

        <div className="solar-intro-text">
          <p>
            Solar energy offers an opportunity to rethink how
            we power our homes and businesses. By exploring
            renewable technology, you can better understand
            the possibilities for your property.
          </p>

          <p>
            At OVO Solutions, we help you explore your options
            with clear information and a straightforward
            approach to making informed decisions.
          </p>

          <Link href="/contact" className="solar-text-link">
            Talk to our team ↗
          </Link>
        </div>
      </section>

      <section className="solar-image-section">
        <div className="solar-image-content">
          <span className="solar-label">ENERGY WITH PURPOSE</span>
          <h2>
            A little sunshine.
            <br />
            A lot of possibility.
          </h2>
          <p>
            Discover how renewable energy can become part
            of a more thoughtful approach to tomorrow.
          </p>
        </div>
      </section>

      <section className="solar-benefits section-padding">
        <div className="solar-section-heading">
          <span className="solar-label">WHY EXPLORE SOLAR?</span>
          <h2>
            Better choices.
            <br />
            <span>Brighter possibilities.</span>
          </h2>
        </div>

        <div className="solar-benefit-grid">
          {benefits.map((item) => (
            <article className="solar-benefit-card" key={item.number}>
              <div className="solar-card-top">
                <span>{item.number}</span>
                <span className="solar-card-icon">{item.icon}</span>
              </div>

              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="solar-process section-padding">
        <div className="solar-process-heading">
          <span className="solar-label">YOUR JOURNEY STARTS HERE</span>
          <h2>
            Solar made
            <br />
            <span>easier to explore.</span>
          </h2>
          <p>
            Take a simple, informed approach to discovering
            solar energy opportunities.
          </p>
        </div>

        <div className="solar-steps">
          {steps.map((step) => (
            <article className="solar-step" key={step.number}>
              <span className="solar-step-number">{step.number}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
              <span className="solar-step-arrow">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section className="solar-faq section-padding">
        <div>
          <span className="solar-label">GOOD QUESTIONS</span>
          <h2>
            Curious about
            <br />
            <span>solar energy?</span>
          </h2>
          <p>
            Here are some helpful starting points for
            understanding solar solutions.
          </p>
        </div>

        <div className="solar-faq-list">
          <details>
            <summary>How does solar energy work?</summary>
            <p>
              Solar panels use photovoltaic technology to
              convert sunlight into electricity that can
              be used by a property.
            </p>
          </details>

          <details>
            <summary>Can solar work for my home?</summary>
            <p>
              Suitability depends on factors such as roof
              orientation, available space, shading and
              your property's energy requirements.
            </p>
          </details>

          <details>
            <summary>Can businesses explore solar solutions?</summary>
            <p>
              Yes. Businesses can explore solar options
              depending on their premises, energy usage
              and individual requirements.
            </p>
          </details>

          <details>
            <summary>Where can I learn more?</summary>
            <p>
              Contact OVO Solutions to discuss your questions
              and explore the information available for
              your circumstances.
            </p>
          </details>
        </div>
      </section>

      <section className="solar-cta">
        <span className="solar-label">YOUR NEXT CHAPTER STARTS HERE</span>
        <h2>
          Ready to explore
          <br />
          a brighter future?
        </h2>
        <p>
          Discover your options and take the next step
          towards understanding solar energy.
        </p>

        <Link href="/quote" className="solar-cta-button">
          Explore your options ↗
        </Link>
      </section>

    </main>
  );
}
