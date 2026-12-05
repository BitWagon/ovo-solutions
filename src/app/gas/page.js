
import Link from "next/link";
import "./gas.css";

const benefits = [
  {
    number: "01",
    icon: "♨",
    title: "Understand your options",
    description:
      "Explore gas options and understand what may work best for your home or business.",
  },
  {
    number: "02",
    icon: "⌂",
    title: "Home comfort",
    description:
      "Learn about heating, hot water and everyday gas usage for comfortable living.",
  },
  {
    number: "03",
    icon: "↗",
    title: "Smarter decisions",
    description:
      "Compare relevant information and make informed decisions about your energy needs.",
  },
];

const steps = [
  {
    number: "01",
    title: "Tell us what you need",
    description:
      "Share a little information about your property and your current gas requirements.",
  },
  {
    number: "02",
    title: "Explore your options",
    description:
      "Review available information and discover solutions that match your requirements.",
  },
  {
    number: "03",
    title: "Make an informed choice",
    description:
      "Understand your options and decide what works best for your circumstances.",
  },
];

const faqs = [
  {
    question: "How can I explore gas options for my property?",
    answer:
      "Start by understanding your current gas usage, property type and energy requirements. You can then explore relevant options and compare the information available.",
  },
  {
    question: "Can I explore gas options for my business?",
    answer:
      "Yes. Gas requirements can vary between homes and businesses. You can share your business requirements through our enquiry form to explore relevant information.",
  },
  {
    question: "What information should I prepare?",
    answer:
      "It can help to have your postcode, property type, current supplier information and an estimate of your gas usage available.",
  },
  {
    question: "Can I combine gas and electricity enquiries?",
    answer:
      "Yes. You can tell us about both your gas and electricity requirements when making an enquiry.",
  },
  {
    question: "Does OVO Solutions supply gas directly?",
    answer:
      "OVO Solutions is an energy solutions information and enquiry platform. We help visitors explore options and do not claim to be a gas supplier or network operator.",
  },
];

export default function GasPage() {
  return (
    <main className="gas-page">

      {/* HERO SECTION */}

      <section className="gas-hero">
        <div className="gas-hero-overlay" />

        <div className="gas-container gas-hero-content">

          <div className="gas-eyebrow gas-hero-eyebrow">
            <span />
            A SMARTER APPROACH TO GAS
          </div>

          <h1>
            Energy for today.
            <br />
            <span>Choices for tomorrow.</span>
          </h1>

          <p>
            Discover gas options, understand your energy
            requirements and make informed choices for
            a more comfortable and efficient future.
          </p>

          <div className="gas-hero-actions">
            <Link href="/#contact" className="gas-button gas-button-light">
              Explore your options <span>↗</span>
            </Link>

            <Link href="/#about" className="gas-text-link">
              Discover OVO Solutions <span>↗</span>
            </Link>
          </div>

          <div className="gas-hero-note">
            <span className="gas-note-dot" />
            Better information. Smarter energy decisions.
          </div>

        </div>

        <div className="gas-hero-bottom">
          <span>GAS SOLUTIONS</span>
          <span>01 — 05</span>
        </div>
      </section>

      {/* INTRODUCTION */}

      <section className="gas-intro gas-section">
        <div className="gas-container gas-intro-grid">

          <div>
            <div className="gas-eyebrow">
              <span />
              UNDERSTANDING YOUR ENERGY
            </div>

            <h2>
              Make your energy
              <span> work smarter.</span>
            </h2>
          </div>

          <div className="gas-intro-copy">
            <p>
              Gas can play an important role in everyday
              comfort, heating and hot water. Understanding
              your options is the first step towards making
              confident energy decisions.
            </p>

            <p>
              OVO Solutions brings useful information together
              to help households and businesses explore
              solutions that suit their individual needs.
            </p>

            <Link href="/#contact" className="gas-inline-link">
              Start exploring <span>↗</span>
            </Link>
          </div>

        </div>
      </section>

      {/* BENEFITS */}

      <section className="gas-benefits gas-section">
        <div className="gas-container">

          <div className="gas-section-heading">
            <div>
              <div className="gas-eyebrow">
                <span />
                WHY EXPLORE GAS OPTIONS?
              </div>

              <h2>
                Better choices begin
                <span> with understanding.</span>
              </h2>
            </div>

            <p>
              Explore the information that helps you
              make more confident decisions.
            </p>
          </div>

          <div className="gas-benefit-grid">

            {benefits.map((item) => (
              <article className="gas-benefit-card" key={item.number}>
                <div className="gas-card-top">
                  <span>{item.number}</span>
                  <span className="gas-card-icon">{item.icon}</span>
                </div>

                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>

                <span className="gas-card-decoration">↗</span>
              </article>
            ))}

          </div>
        </div>
      </section>

      {/* FEATURE SECTION */}

      <section className="gas-feature gas-section">
        <div className="gas-container gas-feature-grid">

          <div className="gas-feature-image">
            <div className="gas-image-caption">
              <span>OVO SOLUTIONS</span>
              <strong>Comfort meets informed choices.</strong>
            </div>
          </div>

          <div className="gas-feature-content">

            <div className="gas-eyebrow">
              <span />
              ENERGY THAT WORKS FOR YOU
            </div>

            <h2>
              Understand today.
              <span> Plan for tomorrow.</span>
            </h2>

            <p>
              Every property has different energy needs.
              Your heating requirements, household size,
              business operations and usage patterns can
              all influence the options worth exploring.
            </p>

            <div className="gas-feature-points">
              <div>
                <span>01</span>
                <p>Understand your current gas usage.</p>
              </div>

              <div>
                <span>02</span>
                <p>Explore relevant energy information.</p>
              </div>

              <div>
                <span>03</span>
                <p>Make decisions with greater confidence.</p>
              </div>
            </div>

            <Link href="/#contact" className="gas-button gas-button-green">
              Talk to our team <span>↗</span>
            </Link>

          </div>
        </div>
      </section>

      {/* PROCESS */}

      <section className="gas-process gas-section">
        <div className="gas-container">

          <div className="gas-process-heading">
            <div className="gas-eyebrow">
              <span />
              HOW IT WORKS
            </div>

            <h2>
              Three steps towards
              <span> smarter choices.</span>
            </h2>
          </div>

          <div className="gas-process-grid">

            {steps.map((step) => (
              <article className="gas-process-card" key={step.number}>
                <span className="gas-process-number">
                  {step.number}
                </span>

                <div className="gas-process-line" />

                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}

          </div>
        </div>
      </section>

      {/* SUSTAINABILITY */}

      <section className="gas-sustainability gas-section">
        <div className="gas-container gas-sustainability-inner">

          <div>
            <div className="gas-eyebrow gas-light-eyebrow">
              <span />
              LOOKING AHEAD
            </div>

            <h2>
              A more thoughtful
              <span> energy future.</span>
            </h2>

            <p>
              Explore energy efficiency, renewable
              technologies and practical ways to
              understand your property's energy needs.
            </p>

            <Link href="/energy-efficiency" className="gas-button gas-button-light">
              Explore energy efficiency <span>↗</span>
            </Link>
          </div>

          <div className="gas-sustainability-mark">
            <span>O</span>
            <small>ENERGY & SOLUTIONS</small>
          </div>

        </div>
      </section>

      {/* FAQ */}

      <section className="gas-faq gas-section">
        <div className="gas-container gas-faq-grid">

          <div className="gas-faq-intro">
            <div className="gas-eyebrow">
              <span />
              COMMON QUESTIONS
            </div>

            <h2>
              Good questions.
              <span> Clear answers.</span>
            </h2>

            <p>
              Find helpful information about gas
              solutions and exploring your options.
            </p>

            <Link href="/#contact" className="gas-inline-link">
              Have another question? Contact us <span>↗</span>
            </Link>
          </div>

          <div className="gas-faq-list">

            {faqs.map((faq, index) => (
              <details className="gas-faq-item" key={faq.question}>
                <summary>
                  <span className="gas-faq-index">
                    0{index + 1}
                  </span>

                  <strong>{faq.question}</strong>

                  <span className="gas-faq-toggle">+</span>
                </summary>

                <p>{faq.answer}</p>
              </details>
            ))}

          </div>

        </div>
      </section>

      {/* FINAL CTA */}

      <section className="gas-final-cta">
        <div className="gas-container gas-final-cta-inner">

          <div>
            <div className="gas-eyebrow gas-light-eyebrow">
              <span />
              LET'S MOVE FORWARD
            </div>

            <h2>
              Your next energy decision
              <span> starts here.</span>
            </h2>

            <p>
              Tell us what you need and explore
              your options with OVO Solutions.
            </p>
          </div>

          <Link href="/#contact" className="gas-button gas-button-light">
            Let's talk <span>↗</span>
          </Link>

        </div>
      </section>

    </main>
  );
}
