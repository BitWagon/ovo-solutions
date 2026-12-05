
import Link from "next/link";
import "./energy-efficiency.css";

const benefits = [
  {
    number: "01",
    icon: "🏡",
    title: "A more efficient home",
    description:
      "Explore practical ways to improve home energy use, understand your options and create a more comfortable living environment.",
  },
  {
    number: "02",
    icon: "📊",
    title: "Smarter energy choices",
    description:
      "Understand how energy is used and discover opportunities to make more informed decisions about efficiency.",
  },
  {
    number: "03",
    icon: "🌱",
    title: "A sustainable future",
    description:
      "Discover thoughtful improvements that can support more responsible energy use and a lower-impact lifestyle.",
  },
];

const solutions = [
  {
    number: "01",
    title: "Home energy efficiency",
    description:
      "Explore insulation, heating controls, lighting and other improvements that can help make your home more efficient.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1100&q=85",
    alt: "Modern energy-conscious home interior",
  },
  {
    number: "02",
    title: "Business energy efficiency",
    description:
      "Discover ways to understand business energy use, improve operational efficiency and explore smarter solutions.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1100&q=85",
    alt: "Modern business office",
  },
];

const steps = [
  {
    number: "01",
    title: "Understand your energy use",
    description:
      "Start by understanding how your home or business uses energy and where improvements may be possible.",
  },
  {
    number: "02",
    title: "Explore your options",
    description:
      "Discover relevant technologies, improvements and solutions that could suit your requirements.",
  },
  {
    number: "03",
    title: "Make informed decisions",
    description:
      "Compare the available options and decide which improvements best match your priorities.",
  },
];

const faqs = [
  {
    question: "What does energy efficiency mean?",
    answer:
      "Energy efficiency means using energy more effectively to achieve the same level of comfort, performance or productivity while avoiding unnecessary energy use.",
  },
  {
    question: "How can I make my home more energy efficient?",
    answer:
      "You can explore improvements such as insulation, efficient lighting, heating controls, draught reduction and energy-efficient appliances.",
  },
  {
    question: "Can businesses improve energy efficiency?",
    answer:
      "Yes. Businesses can review lighting, heating, equipment, building controls and everyday energy-use practices to identify opportunities for improvement.",
  },
  {
    question: "Does OVO Solutions provide energy installations?",
    answer:
      "OVO Solutions is an energy and solutions information and enquiry platform. We help visitors explore available options. Any installation or supply service is subject to the relevant provider and agreement.",
  },
];

export default function EnergyEfficiencyPage() {
  return (
    <main className="ee-page">
      <section className="ee-hero">
        <div className="ee-hero-overlay" />

        <div className="ee-hero-content">
          <span className="ee-eyebrow">
            A SMARTER WAY TO USE ENERGY
          </span>

          <h1>
            Make energy work.
            <br />
            <span>Make tomorrow better.</span>
          </h1>

          <p>
            Discover practical energy-efficiency solutions and
            explore smarter ways to improve how your home or
            business uses energy.
          </p>

          <div className="ee-hero-buttons">
            <Link href="/quote" className="ee-btn-light">
              Explore your options <span>↗</span>
            </Link>

            <Link href="/contact" className="ee-btn-outline">
              Talk to our team <span>↗</span>
            </Link>
          </div>
        </div>

        <div className="ee-hero-bottom">
          <span>SMARTER ENERGY USE</span>
          <span>BETTER EVERYDAY CHOICES</span>
        </div>
      </section>

      <section className="ee-section ee-intro">
        <div>
          <span className="ee-label">A BETTER APPROACH</span>

          <h2>
            Small changes.
            <br />
            <span>Meaningful progress.</span>
          </h2>
        </div>

        <div className="ee-intro-text">
          <p>
            The way we use energy matters. Understanding your
            energy requirements is an important first step
            towards making more informed choices.
          </p>

          <p>
            From everyday improvements to modern energy
            technologies, explore ideas that can help make
            energy use smarter for homes and businesses.
          </p>

          <Link href="/about" className="ee-text-link">
            Discover our approach ↗
          </Link>
        </div>
      </section>

      <section className="ee-image-section">
        <div className="ee-image-content">
          <span className="ee-label">THINK MORE EFFICIENTLY</span>

          <h2>
            Better energy habits start with better choices.
          </h2>

          <p>
            Explore practical improvements, understand
            available technologies and discover opportunities
            to make energy work smarter.
          </p>

          <Link href="/quote" className="ee-btn-light">
            Explore your options ↗
          </Link>
        </div>
      </section>

      <section className="ee-section ee-benefits">
        <div className="ee-section-heading">
          <span className="ee-label">WHY ENERGY EFFICIENCY?</span>

          <h2>
            A smarter way
            <br />
            <span>to move forward.</span>
          </h2>

          <p>
            Discover the benefits of understanding your energy
            use and making more thoughtful decisions.
          </p>
        </div>

        <div className="ee-benefit-grid">
          {benefits.map((benefit) => (
            <article className="ee-benefit-card" key={benefit.number}>
              <div className="ee-card-top">
                <span>{benefit.number}</span>
                <span className="ee-card-icon">{benefit.icon}</span>
              </div>

              <div>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="ee-section ee-solutions">
        <div className="ee-section-heading">
          <span className="ee-label">EXPLORE OUR SOLUTIONS</span>

          <h2>
            Efficiency for
            <br />
            <span>every environment.</span>
          </h2>

          <p>
            Whether you are improving a home or reviewing
            business operations, explore ideas that match
            your energy requirements.
          </p>
        </div>

        <div className="ee-solution-grid">
          {solutions.map((solution) => (
            <article className="ee-solution-card" key={solution.number}>
              <div className="ee-solution-image">
                <img src={solution.image} alt={solution.alt} />
                <span>{solution.number}</span>
              </div>

              <div className="ee-solution-content">
                <h3>{solution.title}</h3>
                <p>{solution.description}</p>

                <Link href="/quote">
                  Explore options ↗
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="ee-section ee-process">
        <div className="ee-process-heading">
          <span className="ee-label">A SIMPLE APPROACH</span>

          <h2>
            Better choices,
            <br />
            <span>step by step.</span>
          </h2>

          <p>
            Exploring energy efficiency does not need to be
            complicated. Start with understanding, explore
            available options and make informed decisions.
          </p>

          <Link href="/contact" className="ee-text-link">
            Get in touch ↗
          </Link>
        </div>

        <div className="ee-steps">
          {steps.map((step) => (
            <article className="ee-step" key={step.number}>
              <span className="ee-step-number">
                {step.number}
              </span>

              <div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>

              <span className="ee-step-arrow">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section className="ee-section ee-faq">
        <div className="ee-faq-heading">
          <span className="ee-label">GOOD TO KNOW</span>

          <h2>
            Your questions.
            <br />
            <span>Clear answers.</span>
          </h2>

          <p>
            Find out more about energy efficiency and the
            options available to homes and businesses.
          </p>
        </div>

        <div className="ee-faq-list">
          {faqs.map((faq) => (
            <details key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="ee-cta">
        <span className="ee-label">YOUR NEXT STEP STARTS HERE</span>

        <h2>
          A brighter future
          <br />
          begins with better choices.
        </h2>

        <p>
          Explore your options and discover a smarter
          approach to energy.
        </p>

        <Link href="/quote" className="ee-cta-button">
          Explore your options ↗
        </Link>
      </section>
    </main>
  );
}
