
import Link from "next/link";
import "./insights.css";

const articles = [
  {
    category: "RENEWABLE ENERGY",
    date: "ENERGY & THE FUTURE",
    title: "Understanding the future of renewable energy.",
    description:
      "Explore renewable energy technologies and discover how changing energy systems are creating new possibilities.",
    image:
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1000&q=85",
    number: "01",
  },
  {
    category: "SMART TECHNOLOGY",
    date: "INNOVATION",
    title: "How smarter technology is changing everyday energy.",
    description:
      "Discover how modern technology can help homes and businesses make more informed energy decisions.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1000&q=85",
    number: "02",
  },
  {
    category: "SUSTAINABLE LIVING",
    date: "BETTER TOMORROW",
    title: "Small changes that can make a meaningful difference.",
    description:
      "Explore practical ideas for using resources more thoughtfully and moving towards a sustainable future.",
    image:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1000&q=85",
    number: "03",
  },
];

export default function InsightsPage() {
  return (
    <main className="insights-page">

      {/* HERO */}
      <section className="insights-hero">
        <div className="insights-hero-background" />

        <div className="insights-hero-content">
          <div className="insights-eyebrow">
            <span />
            IDEAS. KNOWLEDGE. NEW PERSPECTIVES.
          </div>

          <h1>
            Think differently.
            <br />
            <span>Discover more.</span>
          </h1>

          <p>
            Explore ideas, insights and inspiration
            around energy, technology and a more
            sustainable future.
          </p>

          <a href="#latest-insights" className="insights-button">
            Explore our insights <span>↗</span>
          </a>
        </div>

        <div className="insights-hero-bottom">
          <span>KNOWLEDGE FOR A BETTER TOMORROW</span>
          <span>01 — 03</span>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="insights-intro">
        <div className="insights-intro-label">
          <span />
          A WORLD OF NEW POSSIBILITIES
        </div>

        <div className="insights-intro-content">
          <h2>
            Better information.
            <span> Better understanding.</span>
          </h2>

          <p>
            The world of energy and technology is
            constantly evolving. Our insights bring
            together useful information and fresh
            perspectives to help you understand
            what's changing.
          </p>
        </div>
      </section>

      {/* FEATURED ARTICLES */}
      <section
        className="insights-articles"
        id="latest-insights"
      >
        <div className="insights-section-heading">
          <div>
            <div className="insights-eyebrow dark">
              <span />
              EXPLORE OUR THINKING
            </div>

            <h2>
              Ideas worth
              <br />
              <span>exploring.</span>
            </h2>
          </div>

          <p>
            Discover different perspectives on
            renewable energy, smart technology
            and sustainable living.
          </p>
        </div>

        <div className="insights-grid">
          {articles.map((article) => (
            <article
              className="insights-card"
              key={article.number}
            >
              <div className="insights-card-image">
                <img
                  src={article.image}
                  alt={article.title}
                />

                <span className="insights-card-number">
                  {article.number}
                </span>
              </div>

              <div className="insights-card-content">
                <div className="insights-card-meta">
                  <span>{article.category}</span>
                  <span>{article.date}</span>
                </div>

                <h3>{article.title}</h3>

                <p>{article.description}</p>

                <Link href="/contact">
                  Find out more <span>↗</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* FEATURE SECTION */}
      <section className="insights-feature">
        <div className="insights-feature-content">
          <div className="insights-eyebrow">
            <span />
            LOOKING AHEAD
          </div>

          <h2>
            Tomorrow starts
            <br />
            <span>with what we learn today.</span>
          </h2>

          <p>
            Explore smarter choices, discover
            emerging ideas and take a fresh look
            at the possibilities ahead.
          </p>

          <Link href="/services" className="insights-feature-button">
            Explore our solutions <span>↗</span>
          </Link>
        </div>
      </section>

      {/* CONTACT */}
      <section className="insights-contact">
        <div className="insights-eyebrow dark">
          <span />
          LET'S MOVE FORWARD
        </div>

        <h2>
          Have something
          <br />
          <span>on your mind?</span>
        </h2>

        <p>
          Have a question or want to explore
          something further? We'd love to hear
          from you.
        </p>

        <Link href="/contact">
          Let's talk <span>↗</span>
        </Link>
      </section>

    </main>
  );
}
