
"use client";

import { useState } from "react";
import Link from "next/link";
import "./faq.css";

const categories = [
  "All questions",
  "Energy",
  "Electricity",
  "Gas",
  "Solar",
  "Broadband",
  "Sustainability",
];

const questions = [
  {
    category: "Energy",
    question: "What services does Evergreen offer?",
    answer:
      "Evergreen Energy & Solutions provides information and guidance across energy, technology and connectivity solutions, helping homes and businesses explore available options.",
  },
  {
    category: "Energy",
    question: "How can I choose the right energy solution?",
    answer:
      "Start by understanding your requirements, comparing available options and considering your priorities. Our team can help you explore the choices that may suit your needs.",
  },
  {
    category: "Electricity",
    question: "How can I explore electricity options?",
    answer:
      "You can explore electricity options through our Electricity page. Consider your usage, requirements and available options before making a decision.",
  },
  {
    category: "Electricity",
    question: "Can businesses explore electricity solutions?",
    answer:
      "Yes. Businesses can explore electricity options based on their operating requirements and energy needs.",
  },
  {
    category: "Gas",
    question: "How do I find out about gas options?",
    answer:
      "Visit our Gas page to understand the available options and learn more about making informed decisions for your home or business.",
  },
  {
    category: "Gas",
    question: "Can I enquire about business gas requirements?",
    answer:
      "Yes. Contact our team and share your business requirements so we can help you explore relevant options.",
  },
  {
    category: "Solar",
    question: "What are the benefits of solar energy?",
    answer:
      "Solar energy can help you generate electricity using sunlight. The suitability and potential benefits depend on your property, installation requirements and energy usage.",
  },
  {
    category: "Solar",
    question: "How do I enquire about solar solutions?",
    answer:
      "Visit our Solar page or contact us with information about your property and requirements to start exploring solar options.",
  },
  {
    category: "Broadband",
    question: "Can I explore broadband options?",
    answer:
      "Yes. Our Broadband page introduces connectivity options for homes and businesses. Availability and suitability depend on your location and requirements.",
  },
  {
    category: "Broadband",
    question: "What should I consider when choosing broadband?",
    answer:
      "Consider your internet usage, required speed, number of connected devices, budget and the services available at your address.",
  },
  {
    category: "Sustainability",
    question: "How can I make my home more energy efficient?",
    answer:
      "You can explore insulation, efficient appliances, heating controls and other practical improvements. The best approach depends on your property.",
  },
  {
    category: "Sustainability",
    question: "Why is sustainability important?",
    answer:
      "Making thoughtful choices about energy and resources can help reduce unnecessary waste and support a more sustainable future.",
  },
];

export default function FAQPage() {
  const [activeCategory, setActiveCategory] =
    useState("All questions");

  const [search, setSearch] = useState("");
  const [openQuestion, setOpenQuestion] = useState(0);

  const filteredQuestions = questions.filter((item) => {
    const matchesCategory =
      activeCategory === "All questions" ||
      item.category === activeCategory;

    const matchesSearch =
      item.question.toLowerCase().includes(search.toLowerCase()) ||
      item.answer.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <main className="faq-page">

      {/* HERO */}
      <section className="faq-hero">
        <div className="faq-hero-overlay" />

        <div className="faq-hero-content">
          <div className="faq-eyebrow">
            <span />
            HERE TO HELP YOU
          </div>

          <h1>
            Good questions.
            <br />
            <span>Clear answers.</span>
          </h1>

          <p>
            Find helpful information about our
            energy, technology and connectivity
            solutions. Everything starts with
            understanding your options.
          </p>

          <a href="#faq-questions" className="faq-hero-button">
            Find your answers <span>↘</span>
          </a>
        </div>

        <div className="faq-hero-bottom">
          <span>EVERGREEN SUPPORT</span>
          <span>QUESTIONS & ANSWERS</span>
        </div>
      </section>

      {/* INTRO */}
      <section className="faq-intro">
        <div className="faq-eyebrow dark">
          <span />
          FREQUENTLY ASKED QUESTIONS
        </div>

        <div className="faq-intro-grid">
          <h2>
            The information
            <br />
            you need.
            <span> All in one place.</span>
          </h2>

          <p>
            Whether you're exploring energy options,
            looking into solar solutions or comparing
            connectivity services, we're here to help
            you understand the possibilities.
          </p>
        </div>
      </section>

      {/* QUESTIONS */}
      <section className="faq-main" id="faq-questions">
        <div className="faq-heading">
          <div>
            <div className="faq-eyebrow dark">
              <span />
              LET'S FIND YOUR ANSWER
            </div>

            <h2>
              How can we
              <br />
              <span>help you?</span>
            </h2>
          </div>

          <p>
            Browse our categories or search for
            something specific.
          </p>
        </div>

        {/* SEARCH */}
        <div className="faq-search">
          <span>⌕</span>

          <input
            type="search"
            placeholder="Search your question..."
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setOpenQuestion(-1);
            }}
            aria-label="Search frequently asked questions"
          />
        </div>

        {/* CATEGORIES */}
        <div className="faq-categories">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={
                activeCategory === category ? "active" : ""
              }
              onClick={() => {
                setActiveCategory(category);
                setOpenQuestion(0);
              }}
            >
              {category}
            </button>
          ))}
        </div>

        {/* ACCORDION */}
        <div className="faq-list">
          {filteredQuestions.length > 0 ? (
            filteredQuestions.map((item, index) => (
              <article
                className={`faq-item ${
                  openQuestion === index ? "expanded" : ""
                }`}
                key={item.question}
              >
                <button
                  type="button"
                  className="faq-question"
                  onClick={() =>
                    setOpenQuestion(
                      openQuestion === index ? -1 : index
                    )
                  }
                  aria-expanded={openQuestion === index}
                >
                  <span className="faq-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="faq-question-text">
                    {item.question}
                    <small>{item.category}</small>
                  </span>

                  <span className="faq-toggle">
                    {openQuestion === index ? "−" : "+"}
                  </span>
                </button>

                {openQuestion === index && (
                  <div className="faq-answer">
                    <p>{item.answer}</p>
                  </div>
                )}
              </article>
            ))
          ) : (
            <div className="faq-empty">
              <h3>No questions found.</h3>
              <p>
                Try another search term or select a
                different category.
              </p>
              <button
                onClick={() => {
                  setSearch("");
                  setActiveCategory("All questions");
                  setOpenQuestion(0);
                }}
              >
                Clear search
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="faq-contact">
        <div className="faq-contact-content">
          <div className="faq-eyebrow">
            <span />
            STILL NEED A HAND?
          </div>

          <h2>
            Let's talk.
            <br />
            <span>We're here to help.</span>
          </h2>

          <p>
            Can't find the answer you're looking for?
            Get in touch with our team and tell us
            what you need.
          </p>

          <Link href="/contact">
            Contact our team <span>↗</span>
          </Link>
        </div>
      </section>

    </main>
  );
}
