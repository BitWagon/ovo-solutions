
"use client";

import { useState } from "react";
import Link from "next/link";
import "./broadband.css";

const benefits = [
  {
    number: "01",
    icon: "⚡",
    title: "Faster connectivity",
    description:
      "Explore broadband options designed to support smooth browsing, streaming, video calls and everyday online activities.",
    theme: "broadband-green",
  },
  {
    number: "02",
    icon: "⌂",
    title: "Connected homes",
    description:
      "Discover connectivity options that help households stay connected across multiple devices.",
    theme: "broadband-cream",
  },
  {
    number: "03",
    icon: "▦",
    title: "Business solutions",
    description:
      "Understand internet options that can support communication, cloud services and daily business operations.",
    theme: "broadband-mint",
  },
];

const faqs = [
  {
    question: "What is broadband?",
    answer:
      "Broadband is a high-speed internet connection that allows you to browse websites, stream content, use online services and communicate over the internet.",
  },
  {
    question: "How do I choose the right broadband package?",
    answer:
      "Consider how many people use your connection, the number of connected devices, your online activities, available speeds and your budget.",
  },
  {
    question: "What broadband speed do I need?",
    answer:
      "Your ideal speed depends on how you use the internet. Video streaming, gaming, large downloads and multiple simultaneous users may require a faster connection.",
  },
  {
    question: "Is broadband available in my area?",
    answer:
      "Availability depends on your address and local network infrastructure. You should check with the relevant broadband provider to confirm available services.",
  },
  {
    question: "Can businesses get broadband solutions?",
    answer:
      "Yes. Businesses can explore connectivity packages designed around their communication, cloud applications, staff and operational requirements.",
  },
];

export default function BroadbandPage() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <main className="broadband-page">

      {/* HERO SECTION */}
      <section className="broadband-hero">
        <div className="broadband-hero-background" />
        <div className="broadband-hero-overlay" />

        <div className="broadband-container broadband-hero-content">
          <div className="broadband-eyebrow broadband-light-eyebrow">
            <span />
            CONNECTED FOR WHAT COMES NEXT
          </div>

          <h1>
            Better connections.
            <br />
            <span>Brighter possibilities.</span>
          </h1>

          <p>
            Discover broadband and connectivity options designed to keep
            your home and business connected to the things that matter.
          </p>

          <div className="broadband-hero-actions">
            <Link href="/quote" className="broadband-button broadband-button-light">
              Explore your options <span>↗</span>
            </Link>

            <Link href="/#about" className="broadband-text-link">
              Discover our approach <span>↗</span>
            </Link>
          </div>

          <div className="broadband-hero-bottom">
            <span>SMARTER CONNECTIVITY</span>
            <span>HOME & BUSINESS</span>
            <span>BUILT AROUND YOUR NEEDS</span>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="broadband-section broadband-intro">
        <div className="broadband-container broadband-intro-grid">

          <div>
            <div className="broadband-eyebrow">
              <span />
              A MORE CONNECTED WORLD
            </div>

            <h2>
              Connectivity that
              <span> moves life forward.</span>
            </h2>
          </div>

          <div className="broadband-intro-copy">
            <p>
              Reliable internet connectivity plays an important role in
              modern life. From working remotely and learning online to
              running a business, the right broadband solution can make
              everyday activities easier.
            </p>

            <p>
              OVO Solutions helps you explore connectivity options and
              understand what may be suitable for your requirements.
            </p>

            <Link href="/quote" className="broadband-inline-link">
              Explore your options <span>↗</span>
            </Link>
          </div>

        </div>
      </section>

      {/* BENEFITS */}
      <section className="broadband-section broadband-benefits">
        <div className="broadband-container">

          <div className="broadband-section-heading">
            <div>
              <div className="broadband-eyebrow">
                <span />
                WHY CONNECTIVITY MATTERS
              </div>

              <h2>
                More than just
                <span> an internet connection.</span>
              </h2>
            </div>

            <p>
              Explore the possibilities of better connectivity for
              everyday life, work and business.
            </p>
          </div>

          <div className="broadband-benefit-grid">
            {benefits.map((item) => (
              <article
                className={`broadband-benefit-card ${item.theme}`}
                key={item.number}
              >
                <div className="broadband-card-top">
                  <span>{item.number}</span>
                  <span className="broadband-card-icon">{item.icon}</span>
                </div>

                <div className="broadband-card-content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>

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
      <section className="broadband-section broadband-feature">
        <div className="broadband-container broadband-feature-grid">

          <div className="broadband-feature-image">
            <div className="broadband-image-label">
              <span>CONNECTED LIVING</span>
              <span>OVO SOLUTIONS</span>
            </div>
          </div>

          <div className="broadband-feature-content">
            <div className="broadband-eyebrow">
              <span />
              FIND WHAT WORKS FOR YOU
            </div>

            <h2>
              The right connection
              <span> starts with understanding.</span>
            </h2>

            <p>
              Every household and business has different connectivity
              requirements. Understanding your needs is the first step
              towards exploring the right options.
            </p>

            <div className="broadband-feature-points">
              <div>
                <span>01</span>
                <p>Understand your internet usage</p>
              </div>

              <div>
                <span>02</span>
                <p>Explore available connectivity options</p>
              </div>

              <div>
                <span>03</span>
                <p>Compare features and suitability</p>
              </div>

              <div>
                <span>04</span>
                <p>Make an informed decision</p>
              </div>
            </div>

            <Link
              href="/quote"
              className="broadband-button broadband-button-green"
            >
              Start your enquiry <span>↗</span>
            </Link>
          </div>

        </div>
      </section>

      {/* CONNECTIVITY TYPES */}
      <section className="broadband-section broadband-types">
        <div className="broadband-container">

          <div className="broadband-types-heading">
            <div className="broadband-eyebrow broadband-light-eyebrow">
              <span />
              CONNECTIVITY FOR EVERYDAY LIFE
            </div>

            <h2>
              Different needs.
              <br />
              <span>Different possibilities.</span>
            </h2>

            <p>
              Explore connectivity considerations for different
              environments and requirements.
            </p>
          </div>

          <div className="broadband-types-grid">

            <article className="broadband-type-card">
              <span className="broadband-type-number">01 / HOME</span>
              <div className="broadband-type-icon">⌂</div>
              <h3>Home broadband</h3>
              <p>
                Explore options for streaming, browsing, remote working,
                online learning and connecting household devices.
              </p>
              <Link href="/quote">Explore home options ↗</Link>
            </article>

            <article className="broadband-type-card">
              <span className="broadband-type-number">02 / BUSINESS</span>
              <div className="broadband-type-icon">▦</div>
              <h3>Business broadband</h3>
              <p>
                Discover connectivity considerations for business
                communications, cloud platforms and everyday operations.
              </p>
              <Link href="/quote">Explore business options ↗</Link>
            </article>

            <article className="broadband-type-card">
              <span className="broadband-type-number">03 / FUTURE</span>
              <div className="broadband-type-icon">↗</div>
              <h3>Digital connectivity</h3>
              <p>
                Understand how changing technology and connected devices
                are shaping the way we live and work.
              </p>
              <Link href="/quote">Discover possibilities ↗</Link>
            </article>

          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="broadband-section broadband-process">
        <div className="broadband-container">

          <div className="broadband-section-heading">
            <div>
              <div className="broadband-eyebrow">
                <span />
                HOW IT WORKS
              </div>

              <h2>
                A simpler way to
                <span> explore connectivity.</span>
              </h2>
            </div>

            <p>
              Clear information and a straightforward approach can help
              you make more confident decisions.
            </p>
          </div>

          <div className="broadband-process-grid">
            <article>
              <span>01</span>
              <div className="broadband-process-line" />
              <h3>Tell us what you need</h3>
              <p>
                Share your home or business connectivity requirements.
              </p>
            </article>

            <article>
              <span>02</span>
              <div className="broadband-process-line" />
              <h3>Explore your options</h3>
              <p>
                Understand the available choices and important features.
              </p>
            </article>

            <article>
              <span>03</span>
              <div className="broadband-process-line" />
              <h3>Make an informed choice</h3>
              <p>
                Consider your requirements and decide on the next steps.
              </p>
            </article>
          </div>

        </div>
      </section>

      {/* FAQ */}
      <section className="broadband-section broadband-faq">
        <div className="broadband-container broadband-faq-grid">

          <div className="broadband-faq-heading">
            <div className="broadband-eyebrow">
              <span />
              COMMON QUESTIONS
            </div>

            <h2>
              Good questions.
              <span> Clear answers.</span>
            </h2>

            <p>
              Find answers to common questions about broadband
              and connectivity.
            </p>

            <Link href="/contact" className="broadband-inline-link">
              Ask us a question <span>↗</span>
            </Link>
          </div>

          <div className="broadband-faq-list">
            {faqs.map((faq, index) => (
              <div
                className={`broadband-faq-item ${
                  openFaq === index ? "broadband-faq-active" : ""
                }`}
                key={faq.question}
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenFaq(openFaq === index ? -1 : index)
                  }
                  aria-expanded={openFaq === index}
                >
                  <span>{faq.question}</span>
                  <span className="broadband-faq-icon">
                    {openFaq === index ? "−" : "+"}
                  </span>
                </button>

                {openFaq === index && (
                  <div className="broadband-faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* FINAL CTA */}
      <section className="broadband-cta">
        <div className="broadband-container broadband-cta-inner">

          <div className="broadband-eyebrow broadband-light-eyebrow">
            <span />
            YOUR NEXT CONNECTION STARTS HERE
          </div>

          <h2>
            A better connected
            <span> tomorrow starts today.</span>
          </h2>

          <p>
            Discover connectivity options and take the next step
            towards finding what works for you.
          </p>

          <div className="broadband-cta-actions">
            <Link
              href="/quote"
              className="broadband-button broadband-button-light"
            >
              Explore your options <span>↗</span>
            </Link>

            <Link href="/contact" className="broadband-cta-secondary">
              Talk to our team <span>↗</span>
            </Link>
          </div>

        </div>
      </section>

    </main>
  );
}
