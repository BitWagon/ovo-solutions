
import Link from "next/link";
import "./services.css";

const solutions = [
  {
    number: "01",
    icon: "⚡",
    title: "Electricity",
    description:
      "Explore electricity options, understand your usage and discover information to help you make informed energy decisions.",
    href: "/electricity",
    link: "Explore electricity",
  },
  {
    number: "02",
    icon: "♨",
    title: "Gas",
    description:
      "Understand gas requirements for your home or business and explore options for everyday energy needs.",
    href: "/gas",
    link: "Explore gas",
  },
  {
    number: "03",
    icon: "☀",
    title: "Solar energy",
    description:
      "Discover solar technology, renewable energy information and ways to explore a cleaner energy future.",
    href: "/solar",
    link: "Explore solar",
  },
  {
    number: "04",
    icon: "💧",
    title: "Water",
    description:
      "Explore water-related services and learn more about the options available for your property.",
    href: "/water",
    link: "Explore water",
  },
  {
    number: "05",
    icon: "⌁",
    title: "Broadband",
    description:
      "Discover connectivity options and learn about broadband solutions for homes and businesses.",
    href: "/broadband",
    link: "Explore broadband",
  },
  {
    number: "06",
    icon: "↗",
    title: "Energy efficiency",
    description:
      "Find practical ideas to understand energy use, improve efficiency and reduce unnecessary consumption.",
    href: "/energy-efficiency",
    link: "Explore efficiency",
  },
];

const benefits = [
  {
    number: "01",
    title: "Clear information",
    description:
      "Explore useful information that makes energy and connected services easier to understand.",
  },
  {
    number: "02",
    title: "Choices around you",
    description:
      "Consider your property, requirements and priorities when exploring available options.",
  },
  {
    number: "03",
    title: "A forward-looking approach",
    description:
      "Discover new ideas, changing technologies and more sustainable ways of thinking.",
  },
];

const faqs = [
  {
    question: "What services can I explore with OVO Solutions?",
    answer:
      "You can explore electricity, gas, solar energy, water, broadband, electric vehicle charging and energy efficiency information.",
  },
  {
    question: "Can I enquire about more than one service?",
    answer:
      "Yes. You can tell us about multiple requirements through our contact or enquiry form.",
  },
  {
    question: "Does OVO Solutions directly supply energy?",
    answer:
      "OVO Solutions is an energy and solutions information and enquiry platform. We are not an energy supplier or network operator. Any service arrangements are subject to the relevant provider.",
  },
  {
    question: "Are the services available for businesses?",
    answer:
      "Our website is designed to help both households and businesses explore relevant energy, technology and connectivity information.",
  },
  {
    question: "How can I contact OVO Solutions?",
    answer:
      "Visit our contact section and send us your enquiry. Include the service you are interested in so we can better understand your requirements."
  },
];

export default function ServicesPage() {
  return (
    <main className="services-page">

      {/* HERO */}

      <section className="services-hero">
        <div className="services-hero-overlay" />

        <div className="services-container services-hero-content">
          <div className="services-eyebrow services-light-eyebrow">
            <span />
            EXPLORE OVO SOLUTIONS
          </div>

          <h1>
            Smarter energy.
            <br />
            <span>Better possibilities.</span>
          </h1>

          <p>
            Explore energy, technology and connectivity
            solutions designed to help you understand your
            options and make more informed decisions.
          </p>

          <div className="services-hero-actions">
            <Link
              href="#services-list"
              className="services-button services-button-light"
            >
              Explore our services <span>↗</span>
            </Link>

            <Link href="/about" className="services-hero-link">
              Discover OVO Solutions <span>↗</span>
            </Link>
          </div>

          <div className="services-hero-note">
            <span />
            Good energy. Smarter choices. A better tomorrow.
          </div>
        </div>

        <div className="services-hero-bottom">
          <span>ENERGY & SOLUTIONS</span>
          <span>01 — 06</span>
        </div>
      </section>

      {/* INTRODUCTION */}

      <section className="services-intro services-section">
        <div className="services-container services-intro-grid">

          <div>
            <div className="services-eyebrow">
              <span />
              A CLEARER WAY FORWARD
            </div>

            <h2>
              Explore what
              <span> works for you.</span>
            </h2>
          </div>

          <div className="services-intro-copy">
            <p>
              Energy and technology are changing the way
              we live and work. Understanding the options
              available can help you make more confident
              decisions for your home or business.
            </p>

            <p>
              OVO Solutions brings useful information together
              across a range of services, helping you explore
              possibilities and take your next step with
              greater clarity.
            </p>

            <Link href="/#contact" className="services-inline-link">
              Talk to our team <span>↗</span>
            </Link>
          </div>

        </div>
      </section>

      {/* SERVICES GRID */}

      <section
        className="services-list services-section"
        id="services-list"
      >
        <div className="services-container">

          <div className="services-section-heading">
            <div>
              <div className="services-eyebrow">
                <span />
                WHAT WE EXPLORE
              </div>

              <h2>
                Solutions for
                <span> everyday needs.</span>
              </h2>
            </div>

            <p>
              Discover our areas of focus and explore the
              information that matters to you.
            </p>
          </div>

          <div className="services-grid">

            {solutions.map((item, index) => (
              <article
                className={`services-card services-card-${index + 1}`}
                key={item.number}
              >
                <div className="services-card-top">
                  <span>{item.number}</span>
                  <span className="services-card-icon">
                    {item.icon}
                  </span>
                </div>

                <div className="services-card-content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>

                <Link
                  href={item.href}
                  className="services-card-link"
                >
                  {item.link}
                  <span>↗</span>
                </Link>
              </article>
            ))}

          </div>
        </div>
      </section>

      {/* FEATURE IMAGE */}

      <section className="services-feature services-section">
        <div className="services-container services-feature-grid">

          <div className="services-feature-image">
            <div className="services-image-caption">
              <span>THE OVO SOLUTIONS APPROACH</span>
              <strong>
                Better understanding.
                Brighter possibilities.
              </strong>
            </div>
          </div>

          <div className="services-feature-content">

            <div className="services-eyebrow">
              <span />
              WHY EXPLORE WITH OVO SOLUTIONS?
            </div>

            <h2>
              Make informed
              <span> decisions.</span>
            </h2>

            <p>
              Every home and business has different
              requirements. We believe useful information
              and a clearer understanding of available
              options can make the decision-making process
              simpler.
            </p>

            <div className="services-benefit-list">
              {benefits.map((item) => (
                <div key={item.number}>
                  <span>{item.number}</span>

                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="/why-evergreen"
              className="services-button services-button-green"
            >
              Why OVO Solutions <span>↗</span>
            </Link>

          </div>
        </div>
      </section>

      {/* OUR APPROACH */}

      <section className="services-approach services-section">
        <div className="services-container">

          <div className="services-approach-heading">
            <div className="services-eyebrow">
              <span />
              HOW TO GET STARTED
            </div>

            <h2>
              A simple way to
              <span> explore your options.</span>
            </h2>
          </div>

          <div className="services-steps-grid">

            <article>
              <span>01</span>
              <div />
              <h3>Explore your needs</h3>
              <p>
                Consider what you need for your home or
                business and which services interest you.
              </p>
            </article>

            <article>
              <span>02</span>
              <div />
              <h3>Find useful information</h3>
              <p>
                Explore our service pages and learn more
                about the options available.
              </p>
            </article>

            <article>
              <span>03</span>
              <div />
              <h3>Make an enquiry</h3>
              <p>
                Contact OVO Solutions and tell us more about
                the solutions you would like to explore.
              </p>
            </article>

          </div>
        </div>
      </section>

      {/* DARK CTA */}

      <section className="services-future services-section">
        <div className="services-container services-future-inner">

          <div>
            <div className="services-eyebrow services-light-eyebrow">
              <span />
              LOOKING TOWARDS TOMORROW
            </div>

            <h2>
              Better choices.
              <span> A brighter future.</span>
            </h2>

            <p>
              Discover practical information and explore
              solutions that support a more thoughtful
              approach to energy and technology.
            </p>

            <Link
              href="/#contact"
              className="services-button services-button-light"
            >
              Start a conversation <span>↗</span>
            </Link>
          </div>

          <div className="services-future-mark">
            <span>O</span>
            <small>ENERGY & SOLUTIONS</small>
          </div>

        </div>
      </section>

      {/* FAQ */}

      <section className="services-faq services-section">
        <div className="services-container services-faq-grid">

          <div className="services-faq-intro">
            <div className="services-eyebrow">
              <span />
              FREQUENTLY ASKED QUESTIONS
            </div>

            <h2>
              Helpful answers.
              <span> Clearer choices.</span>
            </h2>

            <p>
              Find answers to common questions about
              exploring services with OVO Solutions.
            </p>

            <Link
              href="/#contact"
              className="services-inline-link"
            >
              Ask us a question <span>↗</span>
            </Link>
          </div>

          <div className="services-faq-list">
            {faqs.map((faq, index) => (
              <details
                className="services-faq-item"
                key={faq.question}
              >
                <summary>
                  <span>0{index + 1}</span>
                  <strong>{faq.question}</strong>
                  <span className="services-faq-toggle">+</span>
                </summary>

                <p>{faq.answer}</p>
              </details>
            ))}
          </div>

        </div>
      </section>

      {/* FINAL CTA */}

      <section className="services-final-cta">
        <div className="services-container services-final-inner">

          <div>
            <div className="services-eyebrow services-light-eyebrow">
              <span />
              LET'S MOVE FORWARD
            </div>

            <h2>
              Your next step
              <span> starts here.</span>
            </h2>

            <p>
              Have a question or want to explore your options?
              Get in touch with OVO Solutions.
            </p>
          </div>

          <Link
            href="/#contact"
            className="services-button services-button-light"
          >
            Let's talk <span>↗</span>
          </Link>

        </div>
      </section>

    </main>
  );
}
