
import Link from "next/link";
import "./why-evergreen.css";

const reasons = [
  {
    number: "01",
    title: "Clear information",
    description:
      "We make energy, technology and connectivity topics easier to understand so you can explore your options with confidence.",
  },
  {
    number: "02",
    title: "Smarter choices",
    description:
      "We help you discover relevant solutions and understand the possibilities available for your home or business.",
  },
  {
    number: "03",
    title: "A forward-thinking approach",
    description:
      "We look towards changing technologies and practical ideas that can support a more sustainable future.",
  },
  {
    number: "04",
    title: "Solutions that matter",
    description:
      "From electricity and gas to solar, water and broadband, we bring useful information together in one place.",
  },
];

const principles = [
  {
    number: "01",
    title: "Understand",
    description:
      "Start with clear information about your requirements and the options available.",
  },
  {
    number: "02",
    title: "Explore",
    description:
      "Discover relevant energy, technology and connectivity solutions.",
  },
  {
    number: "03",
    title: "Move forward",
    description:
      "Use better understanding to make informed decisions for tomorrow.",
  },
];

const solutions = [
  {
    title: "Electricity",
    description: "Explore electricity options for your home or business.",
    href: "/electricity",
  },
  {
    title: "Gas",
    description: "Understand gas options and your energy requirements.",
    href: "/gas",
  },
  {
    title: "Solar Solutions",
    description: "Discover renewable energy and solar technology.",
    href: "/solar",
  },
  {
    title: "Broadband",
    description: "Explore connectivity and broadband options.",
    href: "/broadband",
  },
];

export default function WhyEvergreenPage() {
  return (
    <main className="why-page">
      {/* HERO */}
      <section className="why-hero">
        <div className="why-hero-overlay" />

        <div className="why-container why-hero-content">
          <span className="why-eyebrow">
            <span className="why-eyebrow-line" />
            THE OVO SOLUTIONS DIFFERENCE
          </span>

          <h1>
            Better thinking.
            <br />
            <span>Brighter possibilities.</span>
          </h1>

          <p>
            Discover a clearer approach to energy, technology
            and connectivity. Explore useful information,
            smarter choices and ideas for a better tomorrow.
          </p>

          <div className="why-hero-actions">
            <Link href="/#services" className="why-button-light">
              Explore our solutions <span>↗</span>
            </Link>

            <Link href="/about" className="why-hero-link">
              Get to know us <span>↗</span>
            </Link>
          </div>
        </div>

        <div className="why-hero-bottom">
          <span>CLARITY</span>
          <span>SMARTER CHOICES</span>
          <span>SUSTAINABILITY</span>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="why-intro">
        <div className="why-container why-intro-grid">
          <div>
            <span className="why-label">
              WHY OVO SOLUTIONS
            </span>

            <h2>
              A different way
              <br />
              to look at
              <br />
              <span>tomorrow.</span>
            </h2>
          </div>

          <div className="why-intro-copy">
            <p>
              The worlds of energy and technology are changing.
              Understanding the available options has never
              been more important.
            </p>

            <p>
              At OVO Solutions, we believe
              that better decisions begin with better
              information. Our aim is to make exploring
              different solutions simpler and more accessible.
            </p>

            <p>
              We bring together useful information across
              energy, renewable technology, water and
              connectivity to help people explore what
              could work for them.
            </p>

            <Link href="/about" className="why-text-link">
              Discover more about OVO Solutions <span>↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="why-reasons">
        <div className="why-container">
          <div className="why-section-heading">
            <span className="why-label">
              WHAT MAKES US DIFFERENT
            </span>

            <h2>
              A better approach.
              <br />
              <span>Built around you.</span>
            </h2>

            <p>
              Our approach is based on making information
              clearer, exploring possibilities and encouraging
              thoughtful decisions.
            </p>
          </div>

          <div className="why-reasons-grid">
            {reasons.map((reason, index) => (
              <article
                className={`why-reason-card why-reason-${index + 1}`}
                key={reason.number}
              >
                <div className="why-reason-top">
                  <span>{reason.number}</span>
                  <span className="why-reason-symbol">
                    ↗
                  </span>
                </div>

                <div>
                  <h3>{reason.title}</h3>
                  <p>{reason.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="why-approach">
        <div className="why-approach-image" />

        <div className="why-approach-content">
          <span className="why-label">
            OUR APPROACH
          </span>

          <h2>
            Understand more.
            <br />
            <span>Choose better.</span>
          </h2>

          <p>
            We believe exploring your options should feel
            straightforward. That's why our approach focuses
            on three simple steps that help make information
            easier to understand.
          </p>

          <div className="why-principles">
            {principles.map((principle) => (
              <div
                className="why-principle"
                key={principle.number}
              >
                <span>{principle.number}</span>

                <div>
                  <h3>{principle.title}</h3>
                  <p>{principle.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SUSTAINABILITY */}
      <section className="why-sustainability">
        <div className="why-container why-sustainability-inner">
          <div className="why-sustainability-copy">
            <span className="why-label">
              LOOKING AHEAD
            </span>

            <h2>
              A more thoughtful
              <br />
              approach to
              <br />
              <span>sustainability.</span>
            </h2>

            <p>
              A better future starts with understanding
              the choices available today. We encourage
              exploring renewable energy, smarter technology
              and practical ways to think about resource use.
            </p>

            <Link href="/solar" className="why-sustainability-link">
              Explore solar solutions <span>↗</span>
            </Link>
          </div>

          <div className="why-sustainability-image">
            <div className="why-image-caption">
              <span>ENERGY FOR TOMORROW</span>
              <span>OVO SOLUTIONS</span>
            </div>
          </div>
        </div>
      </section>

      {/* SOLUTIONS */}
      <section className="why-solutions">
        <div className="why-container">
          <div className="why-solutions-heading">
            <div>
              <span className="why-label">
                EXPLORE OUR WORLD
              </span>

              <h2>
                Discover the
                <br />
                <span>possibilities.</span>
              </h2>
            </div>

            <p>
              Explore the different areas where information
              and smarter choices can help you move forward.
            </p>
          </div>

          <div className="why-solutions-grid">
            {solutions.map((solution, index) => (
              <Link
                href={solution.href}
                className="why-solution-card"
                key={solution.title}
              >
                <span className="why-solution-number">
                  0{index + 1}
                </span>

                <h3>{solution.title}</h3>

                <p>{solution.description}</p>

                <span className="why-solution-arrow">
                  Explore solution ↗
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="why-cta">
        <div className="why-container why-cta-inner">
          <span className="why-label">
            LET'S MOVE FORWARD
          </span>

          <h2>
            Good energy.
            <br />
            <span>Better possibilities.</span>
          </h2>

          <p>
            Have a question or want to explore your options?
            Start a conversation with OVO Solutions.
          </p>

          <Link href="/#contact" className="why-cta-button">
            Let's talk <span>↗</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
