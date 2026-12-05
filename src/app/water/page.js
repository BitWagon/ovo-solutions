
"use client";

import { useState } from "react";
import Link from "next/link";
import "./water.css";

const benefits = [
  {
    number: "01",
    icon: "💧",
    title: "Understand your options",
    description:
      "Explore water-related services and understand the options available for your home or business.",
    tone: "green",
  },
  {
    number: "02",
    icon: "🌿",
    title: "Make informed choices",
    description:
      "Get clear information to help you make practical and thoughtful decisions about water.",
    tone: "cream",
  },
  {
    number: "03",
    icon: "♻️",
    title: "Think more sustainably",
    description:
      "Discover practical ways to use water responsibly and reduce unnecessary waste.",
    tone: "mint",
  },
];

const steps = [
  {
    number: "01",
    title: "Tell us what you need",
    description:
      "Share a little information about your property, requirements and the type of water service you are exploring.",
  },
  {
    number: "02",
    title: "Explore your options",
    description:
      "We help you understand relevant options and information based on your requirements.",
  },
  {
    number: "03",
    title: "Make your next move",
    description:
      "Review the information and decide which option is right for your circumstances.",
  },
];

const faqs = [
  {
    question: "What water solutions can I explore?",
    answer:
      "You can explore information about water services, supply options, business requirements and practical ways to manage water usage.",
  },
  {
    question: "Can I enquire about water services for my business?",
    answer:
      "Yes. You can contact our team with your business requirements so we can understand what information and options may be relevant.",
  },
  {
    question: "How do I get started?",
    answer:
      "Start by visiting our contact or quote page and sharing some basic details about your requirements.",
  },
  {
    question: "Can I learn about sustainable water usage?",
    answer:
      "Yes. We aim to help visitors discover practical information about responsible water usage and reducing unnecessary waste.",
  },
];

export default function WaterPage() {
  const [activeFaq, setActiveFaq] = useState(0);

  return (
    <main className="water-page">
      {/* HERO SECTION */}
      <section className="water-hero">
        <div className="water-hero-background" />

        <div className="water-hero-overlay" />

        <div className="water-container water-hero-content">
          <div className="water-eyebrow water-light-eyebrow">
            <span />
            A FRESH PERSPECTIVE ON WATER
          </div>

          <h1>
            Every drop
            <br />
            matters.
            <br />
            <span>Every choice</span>
            <br />
            creates change.
          </h1>

          <p>
            Discover practical water solutions, explore your options
            and find smarter ways to make every drop count.
          </p>

          <div className="water-hero-actions">
            <Link href="/quote" className="water-button water-button-light">
              Explore your options <span>↗</span>
            </Link>

            <Link href="/#about" className="water-text-link">
              Discover our approach <span>↗</span>
            </Link>
          </div>

          <div className="water-hero-bottom">
            <span>01 / WATER SOLUTIONS</span>
            <span>BETTER CHOICES START HERE ↓</span>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="water-intro water-section">
        <div className="water-container water-intro-grid">
          <div>
            <div className="water-eyebrow">
              <span />
              A MORE THOUGHTFUL APPROACH
            </div>

            <h2>
              Water is essential.
              <br />
              <span>Making informed choices matters.</span>
            </h2>
          </div>

          <div className="water-intro-copy">
            <p>
              Water plays an important role in every home and
              business. Understanding your requirements is the
              first step towards making confident decisions.
            </p>

            <p>
              At OVO Solutions, we make it easier to explore relevant
              information, understand available options and take
              your next step with clarity.
            </p>

            <Link href="/contact" className="water-inline-link">
              Talk to our team <span>↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="water-benefits water-section" id="water-benefits">
        <div className="water-container">
          <div className="water-section-heading">
            <div>
              <div className="water-eyebrow">
                <span />
                WATER, MADE SIMPLER
              </div>

              <h2>
                Better understanding.
                <br />
                <span>Better decisions.</span>
              </h2>
            </div>

            <p>
              Explore useful information and discover a more
              considered approach to water.
            </p>
          </div>

          <div className="water-benefit-grid">
            {benefits.map((benefit) => (
              <article
                className={`water-benefit-card water-${benefit.tone}`}
                key={benefit.number}
              >
                <div className="water-card-top">
                  <span>{benefit.number}</span>
                  <span className="water-card-icon">
                    {benefit.icon}
                  </span>
                </div>

                <div className="water-card-content">
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>

                  <Link href="/quote">
                    Explore options <span>↗</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURE SECTION */}
      <section className="water-feature water-section">
        <div className="water-container water-feature-grid">
          <div className="water-feature-image">
            <div className="water-image-label">
              <span>OVO SOLUTIONS</span>
              <span>THINK RESPONSIBLY</span>
            </div>
          </div>

          <div className="water-feature-content">
            <div className="water-eyebrow">
              <span />
              EVERY DROP HAS A PURPOSE
            </div>

            <h2>
              Small changes.
              <br />
              <span>Meaningful impact.</span>
            </h2>

            <p>
              Responsible water usage starts with understanding
              how water is used every day. Simple changes in
              everyday habits can help reduce unnecessary waste.
            </p>

            <div className="water-feature-points">
              <div>
                <span>01</span>
                <p>Understand your water usage</p>
              </div>

              <div>
                <span>02</span>
                <p>Identify opportunities to reduce waste</p>
              </div>

              <div>
                <span>03</span>
                <p>Make thoughtful everyday choices</p>
              </div>
            </div>

            <Link href="/contact" className="water-button water-button-green">
              Find out more <span>↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="water-process water-section">
        <div className="water-container">
          <div className="water-process-heading">
            <div className="water-eyebrow water-light-eyebrow">
              <span />
              YOUR NEXT STEP
            </div>

            <h2>
              Simple steps.
              <br />
              <span>Clear direction.</span>
            </h2>

            <p>
              Getting started should feel straightforward.
              Here is how you can begin exploring your options.
            </p>
          </div>

          <div className="water-process-grid">
            {steps.map((step) => (
              <article className="water-process-card" key={step.number}>
                <span className="water-process-number">
                  {step.number}
                </span>

                <div className="water-process-line" />

                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="water-faq water-section">
        <div className="water-container water-faq-grid">
          <div className="water-faq-heading">
            <div className="water-eyebrow">
              <span />
              GOOD TO KNOW
            </div>

            <h2>
              Questions?
              <br />
              <span>We've got answers.</span>
            </h2>

            <p>
              Find helpful information about our water solutions
              and how to get started.
            </p>

            <Link href="/contact" className="water-inline-link">
              Still have questions? Contact us <span>↗</span>
            </Link>
          </div>

          <div className="water-faq-list">
            {faqs.map((faq, index) => (
              <article
                className={`water-faq-item ${
                  activeFaq === index ? "water-faq-active" : ""
                }`}
                key={faq.question}
              >
                <button
                  type="button"
                  onClick={() =>
                    setActiveFaq(activeFaq === index ? -1 : index)
                  }
                  aria-expanded={activeFaq === index}
                >
                  <span>{faq.question}</span>
                  <span className="water-faq-icon">
                    {activeFaq === index ? "−" : "+"}
                  </span>
                </button>

                {activeFaq === index && (
                  <div className="water-faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="water-cta">
        <div className="water-container water-cta-inner">
          <div className="water-eyebrow water-light-eyebrow">
            <span />
            LET'S TAKE THE NEXT STEP
          </div>

          <h2>
            Better water choices
            <br />
            <span>start with a conversation.</span>
          </h2>

          <p>
            Tell us what you are looking for.
            Let's explore the possibilities together.
          </p>

          <div className="water-cta-actions">
            <Link href="/contact" className="water-button water-button-light">
              Let's talk <span>↗</span>
            </Link>

            <Link href="/quote" className="water-cta-secondary">
              Request information <span>↗</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
