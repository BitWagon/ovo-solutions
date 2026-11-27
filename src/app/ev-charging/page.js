
import Link from "next/link";
import "./ev-charging.css";

const benefits = [
  {
    number: "01",
    icon: "🏡",
    title: "Charging at home",
    description:
      "Explore home charging options that can make charging your electric vehicle more convenient.",
  },
  {
    number: "02",
    icon: "🏢",
    title: "Business charging",
    description:
      "Discover charging possibilities for workplaces, commercial premises and business environments.",
  },
  {
    number: "03",
    icon: "🌱",
    title: "A cleaner direction",
    description:
      "Learn how electric mobility can support a more sustainable approach to everyday transportation.",
  },
];

const steps = [
  {
    number: "01",
    title: "Understand your requirements",
    description:
      "Consider your vehicle, charging habits, property and the way you travel.",
  },
  {
    number: "02",
    title: "Explore charging options",
    description:
      "Discover different charging solutions for homes, workplaces and other locations.",
  },
  {
    number: "03",
    title: "Make an informed decision",
    description:
      "Compare the available possibilities and choose an approach that suits your needs.",
  },
];

export default function EVChargingPage() {
  return (
    <main className="ev-page">

      {/* HERO */}
      <section className="ev-hero">
        <div className="ev-hero-overlay" />

        <div className="ev-hero-content">
          <span className="ev-eyebrow">
            MOVING TOWARDS A BETTER TOMORROW
          </span>

          <h1>
            Drive forward.
            <br />
            <span>Think electric.</span>
          </h1>

          <p>
            Discover electric vehicle charging solutions
            and explore smarter ways to power the journeys
            that matter.
          </p>

          <div className="ev-hero-buttons">
            <Link href="/quote" className="ev-btn-light">
              Explore your options <span>↗</span>
            </Link>

            <Link href="/#services" className="ev-btn-outline">
              Discover our solutions
            </Link>
          </div>
        </div>

        <div className="ev-hero-bottom">
          <span>ELECTRIC MOBILITY</span>
          <span>POWERING WHAT COMES NEXT</span>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="ev-intro ev-section">
        <div>
          <span className="ev-label">THE FUTURE OF TRANSPORT</span>

          <h2>
            A smarter way
            <br />
            to <span>move forward.</span>
          </h2>
        </div>

        <div className="ev-intro-text">
          <p>
            Electric vehicles are changing the way people
            think about transportation. Charging solutions
            are an important part of making electric mobility
            work for everyday life.
          </p>

          <p>
            Whether you are exploring home charging or
            considering solutions for a business, understanding
            your options is a useful first step.
          </p>

          <Link href="/contact" className="ev-text-link">
            Speak with our team ↗
          </Link>
        </div>
      </section>

      {/* IMAGE SECTION */}
      <section className="ev-image-section">
        <div className="ev-image-content">
          <span className="ev-label">CONNECTED TO THE FUTURE</span>

          <h2>
            New ways to travel.
            <br />
            New possibilities.
          </h2>

          <p>
            Explore how electric vehicle charging can become
            part of a more thoughtful approach to mobility.
          </p>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="ev-benefits ev-section">
        <div className="ev-section-heading">
          <span className="ev-label">EXPLORE THE POSSIBILITIES</span>

          <h2>
            Charging solutions.
            <br />
            <span>Designed around you.</span>
          </h2>

          <p>
            Different properties and lifestyles have
            different charging requirements. Discover
            the options available.
          </p>
        </div>

        <div className="ev-benefit-grid">
          {benefits.map((item) => (
            <article className="ev-benefit-card" key={item.number}>
              <div className="ev-card-top">
                <span>{item.number}</span>
                <span className="ev-card-icon">{item.icon}</span>
              </div>

              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CHARGING OPTIONS */}
      <section className="ev-options ev-section">
        <div className="ev-options-heading">
          <span className="ev-label">FIND YOUR APPROACH</span>

          <h2>
            Different journeys.
            <br />
            <span>Different solutions.</span>
          </h2>
        </div>

        <div className="ev-option-grid">
          <article className="ev-option-card">
            <div className="ev-option-image ev-home-image" />

            <div className="ev-option-content">
              <span>01 / RESIDENTIAL</span>
              <h3>Home charging</h3>

              <p>
                Explore charging options for your home
                and understand the factors involved in
                choosing a suitable installation.
              </p>

              <Link href="/quote">
                Explore home options ↗
              </Link>
            </div>
          </article>

          <article className="ev-option-card">
            <div className="ev-option-image ev-business-image" />

            <div className="ev-option-content">
              <span>02 / COMMERCIAL</span>
              <h3>Business charging</h3>

              <p>
                Discover charging possibilities for
                workplaces, commercial buildings and
                business properties.
              </p>

              <Link href="/contact">
                Explore business options ↗
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* PROCESS */}
      <section className="ev-process ev-section">
        <div className="ev-process-heading">
          <span className="ev-label">A SIMPLE WAY FORWARD</span>

          <h2>
            Start with
            <br />
            <span>understanding.</span>
          </h2>

          <p>
            Take a practical approach to exploring
            electric vehicle charging.
          </p>
        </div>

        <div className="ev-steps">
          {steps.map((step) => (
            <article className="ev-step" key={step.number}>
              <span className="ev-step-number">{step.number}</span>

              <div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>

              <span className="ev-step-arrow">↗</span>
            </article>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="ev-faq ev-section">
        <div className="ev-faq-heading">
          <span className="ev-label">GOOD QUESTIONS</span>

          <h2>
            Let's talk
            <br />
            <span>electric.</span>
          </h2>

          <p>
            A few helpful answers to get you started
            with electric vehicle charging.
          </p>
        </div>

        <div className="ev-faq-list">
          <details>
            <summary>What is an EV charging point?</summary>
            <p>
              An EV charging point is equipment used to
              supply electricity to charge an electric
              vehicle's battery.
            </p>
          </details>

          <details>
            <summary>Can I charge an electric vehicle at home?</summary>
            <p>
              Yes. Home charging options are available,
              subject to property suitability, electrical
              requirements and installation considerations.
            </p>
          </details>

          <details>
            <summary>Can businesses install EV chargers?</summary>
            <p>
              Businesses can explore charging facilities
              for employees, visitors and other users,
              depending on their premises and requirements.
            </p>
          </details>

          <details>
            <summary>How do I choose a charging solution?</summary>
            <p>
              Consider your vehicle, daily travel,
              charging frequency, property and budget
              before comparing available options.
            </p>
          </details>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="ev-cta">
        <span className="ev-label">
          THE FUTURE IS MOVING
        </span>

        <h2>
          Ready to explore
          <br />
          electric mobility?
        </h2>

        <p>
          Discover your charging options and take
          the next step towards a more connected future.
        </p>

        <Link href="/quote" className="ev-cta-button">
          Explore your options ↗
        </Link>
      </section>

    </main>
  );
}
