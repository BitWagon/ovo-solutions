
import Link from "next/link";
import "./electricity.css";

const benefits = [
  {
    number: "01",
    title: "Understand your options",
    description:
      "Explore different electricity arrangements and understand what matters when choosing an energy option.",
    icon: "⚡",
  },
  {
    number: "02",
    title: "Make informed decisions",
    description:
      "Compare important features, contract considerations and available options before making a decision.",
    icon: "◎",
  },
  {
    number: "03",
    title: "Think about tomorrow",
    description:
      "Discover renewable electricity, cleaner technologies and opportunities to make energy use more efficient.",
    icon: "↗",
  },
];

const steps = [
  {
    number: "01",
    title: "Tell us what you need",
    description:
      "Share a little information about your property and electricity requirements.",
  },
  {
    number: "02",
    title: "Explore your options",
    description:
      "Review relevant electricity choices and understand the features that matter to you.",
  },
  {
    number: "03",
    title: "Choose your next step",
    description:
      "Decide how you would like to proceed with clear information and guidance.",
  },
];

const faqs = [
  {
    question: "What electricity options can I explore?",
    answer:
      "Electricity options may include different tariffs, contract arrangements and renewable electricity choices. Availability and suitability depend on your location and circumstances.",
  },
  {
    question: "Can I explore renewable electricity?",
    answer:
      "Yes. You can learn about renewable electricity options, renewable generation and the questions worth asking when reviewing an energy arrangement.",
  },
  {
    question: "How can I understand my electricity costs?",
    answer:
      "Review your electricity usage, unit rates, standing charges, contract terms and any additional fees. Always check the complete terms before choosing an arrangement.",
  },
  {
    question: "Can I ask OVO Solutions for help?",
    answer:
      "Yes. You can contact OVO Solutions with your enquiry. We can help you understand the information you need to consider your available options.",
  },
];

export default function ElectricityPage() {
  return (
    <main className="electricity-page">
      {/* HERO */}
      <section className="electricity-hero">
        <div className="electricity-hero-overlay" />

        <div className="electricity-container electricity-hero-content">
          <div className="electricity-eyebrow">
            <span />
            POWERING BETTER POSSIBILITIES
          </div>

          <h1>
            A smarter way
            <br />
            to think about
            <br />
            <span>electricity.</span>
          </h1>

          <p>
            Explore electricity options, understand what matters and
            discover smarter ways to move towards a more sustainable future.
          </p>

          <div className="electricity-hero-actions">
            <Link href="/#contact" className="electricity-btn-primary">
              Explore your options <span>↗</span>
            </Link>

            <Link href="#electricity-about" className="electricity-btn-light">
              Discover more <span>↓</span>
            </Link>
          </div>

          <div className="electricity-hero-note">
            <span className="electricity-note-dot" />
            BETTER INFORMATION. SMARTER ENERGY DECISIONS.
          </div>
        </div>

        <div className="electricity-hero-bottom">
          <span>OVO SOLUTIONS</span>
          <span>01 / ELECTRICITY</span>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section
        className="electricity-intro electricity-section"
        id="electricity-about"
      >
        <div className="electricity-container electricity-intro-grid">
          <div>
            <div className="electricity-eyebrow electricity-eyebrow-green">
              A BETTER ENERGY PERSPECTIVE
            </div>

            <h2>
              Electricity choices
              <br />
              deserve <span>clarity.</span>
            </h2>
          </div>

          <div className="electricity-intro-text">
            <p>
              Electricity is an essential part of everyday life. But
              understanding your options should not feel complicated.
            </p>

            <p>
              OVO Solutions helps you explore important considerations, discover
              energy possibilities and make more informed decisions for your
              home or business.
            </p>

            <Link href="/#contact" className="electricity-text-link">
              Talk to our team <span>↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="electricity-benefits electricity-section">
        <div className="electricity-container">
          <div className="electricity-section-heading">
            <div>
              <div className="electricity-eyebrow electricity-eyebrow-green">
                WHY EXPLORE WITH OVO SOLUTIONS
              </div>

              <h2>
                A clearer path
                <br />
                to <span>better choices.</span>
              </h2>
            </div>

            <p>
              Good decisions start with good information. Discover what to
              consider when exploring electricity options.
            </p>
          </div>

          <div className="electricity-benefit-grid">
            {benefits.map((benefit) => (
              <article className="electricity-benefit-card" key={benefit.number}>
                <div className="electricity-card-top">
                  <span>{benefit.number}</span>
                  <span className="electricity-card-icon">{benefit.icon}</span>
                </div>

                <h3>{benefit.title}</h3>

                <p>{benefit.description}</p>

                <div className="electricity-card-line" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* RENEWABLE ENERGY FEATURE */}
      <section className="electricity-renewable">
        <div className="electricity-renewable-image" />

        <div className="electricity-renewable-content">
          <div className="electricity-eyebrow electricity-eyebrow-light">
            LOOKING TOWARDS THE FUTURE
          </div>

          <h2>
            Energy today.
            <br />
            Possibilities
            <br />
            <span>for tomorrow.</span>
          </h2>

          <p>
            Discover renewable electricity, solar generation and the
            technologies helping shape a more sustainable energy future.
          </p>

          <Link href="/#services" className="electricity-renewable-link">
            Explore our solutions <span>↗</span>
          </Link>
        </div>
      </section>

      {/* PROCESS */}
      <section className="electricity-process electricity-section">
        <div className="electricity-container">
          <div className="electricity-section-heading">
            <div>
              <div className="electricity-eyebrow electricity-eyebrow-green">
                HOW IT WORKS
              </div>

              <h2>
                Three steps.
                <br />
                <span>More clarity.</span>
              </h2>
            </div>

            <p>
              A straightforward way to start exploring electricity
              possibilities with OVO Solutions.
            </p>
          </div>

          <div className="electricity-process-grid">
            {steps.map((step) => (
              <article className="electricity-process-card" key={step.number}>
                <span className="electricity-process-number">
                  {step.number}
                </span>

                <div className="electricity-process-arrow">↗</div>

                <h3>{step.title}</h3>

                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="electricity-cta">
        <div className="electricity-container electricity-cta-inner">
          <div>
            <div className="electricity-eyebrow electricity-eyebrow-light">
              YOUR NEXT STEP STARTS HERE
            </div>

            <h2>
              Let's make energy
              <br />
              <span>easier to understand.</span>
            </h2>

            <p>
              Have questions about electricity options? Start a conversation
              with OVO Solutions.
            </p>
          </div>

          <Link href="/#contact" className="electricity-btn-white">
            Get in touch <span>↗</span>
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="electricity-faq electricity-section">
        <div className="electricity-container electricity-faq-grid">
          <div>
            <div className="electricity-eyebrow electricity-eyebrow-green">
              NEED A LITTLE MORE INFORMATION?
            </div>

            <h2>
              Frequently
              <br />
              asked <span>questions.</span>
            </h2>

            <p className="electricity-faq-intro">
              Find answers to common questions about electricity and
              understanding your options.
            </p>

            <Link href="/#contact" className="electricity-text-link">
              Ask us a question <span>↗</span>
            </Link>
          </div>

          <div className="electricity-faq-list">
            {faqs.map((faq, index) => (
              <details
                className="electricity-faq-item"
                key={faq.question}
                open={index === 0}
              >
                <summary>
                  {faq.question}
                  <span>+</span>
                </summary>

                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* PAGE FOOTER */}
      <footer className="electricity-footer">
        <div className="electricity-container electricity-footer-inner">
          <Link href="/" className="electricity-footer-brand">
            <span className="electricity-footer-logo">e</span>

            <span>
              OVO SOLUTIONS
              <small>ENERGY &amp; SOLUTIONS</small>
            </span>
          </Link>

          <p>
            A fresh perspective on energy, technology and a more sustainable
            future.
          </p>

          <div className="electricity-footer-links">
            <Link href="/">Home</Link>
            <Link href="/#services">Our solutions</Link>
            <Link href="/#about">About us</Link>
            <Link href="/#contact">Contact us</Link>
          </div>

          <div className="electricity-footer-bottom">
            <span>© 2026 OVO SOLUTIONS. ALL RIGHTS RESERVED.</span>
            <Link href="/">BACK TO HOME ↑</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
