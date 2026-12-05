
"use client";

import { useState } from "react";
import Link from "next/link";
import "./contact.css";

const contactOptions = [
  {
    number: "01",
    title: "General enquiries",
    description: "Questions about OVO Solutions and our approach.",
    icon: "✳",
  },
  {
    number: "02",
    title: "Business enquiries",
    description: "Discuss energy and business requirements.",
    icon: "↗",
  },
  {
    number: "03",
    title: "Explore solutions",
    description: "Find out more about our available services.",
    icon: "🌿",
  },
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "General enquiry",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  function handleChange(e) {
    setForm((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to send your enquiry."
        );
      }

      setSubmitted(true);
    } catch (error) {
      console.error("Contact form error:", error);

      setErrorMessage(
        error.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="contact-page">

      <section className="contact-hero">
        <div className="contact-hero-overlay" />

        <div className="contact-container contact-hero-content">
          <div className="contact-eyebrow contact-light">
            <span />
            WE'RE HERE TO HELP
          </div>

          <h1>
            Let's start a
            <br />
            <span>conversation.</span>
          </h1>

          <p>
            Have a question, exploring your options or simply
            want to know more? We'd love to hear from you.
          </p>

          <div className="contact-hero-bottom">
            <span>OVO SOLUTIONS</span>
            <span>YOUR NEXT STEP STARTS HERE ↓</span>
          </div>
        </div>
      </section>

      <section className="contact-intro">
        <div className="contact-container contact-intro-grid">
          <div>
            <div className="contact-eyebrow">
              <span />
              GET IN TOUCH
            </div>

            <h2>
              Good things
              <br />
              <span>start with a conversation.</span>
            </h2>
          </div>

          <p>
            Every enquiry matters. Tell us a little about what
            you're looking for and we'll help you understand
            the next steps.
          </p>
        </div>
      </section>

      <section className="contact-options">
        <div className="contact-container">
          <div className="contact-options-grid">
            {contactOptions.map((item) => (
              <article className="contact-option-card" key={item.number}>
                <div className="contact-option-top">
                  <span>{item.number}</span>
                  <span className="contact-option-icon">
                    {item.icon}
                  </span>
                </div>

                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-form-section">
        <div className="contact-container contact-form-grid">

          <div className="contact-form-info">
            <div className="contact-eyebrow">
              <span />
              SEND US A MESSAGE
            </div>

            <h2>
              Tell us what
              <br />
              <span>you have in mind.</span>
            </h2>

            <p>
              Complete the form with your details and enquiry.
              We'll use this information to understand what
              you're looking for.
            </p>

            <div className="contact-info-note">
              <span>✳</span>
              <div>
                <strong>A better way forward.</strong>
                <p>
                  Clear information. Thoughtful conversations.
                  Better possibilities.
                </p>
              </div>
            </div>
          </div>

          <div className="contact-form-card">
            {submitted ? (
              <div className="contact-success">
                <span>✓</span>

                <h3>Thank you for your enquiry.</h3>

                <p>
                  Your enquiry has been submitted successfully.
                  Our system has received your details.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setForm({
                      name: "",
                      email: "",
                      phone: "",
                      subject: "General enquiry",
                      message: "",
                    });

                    setSubmitted(false);
                    setErrorMessage("");
                  }}
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="contact-form-heading">
                  <span>01 — YOUR DETAILS</span>
                  <h3>How can we help?</h3>
                </div>

                <div className="contact-input-grid">
                  <label>
                    Full name *
                    <input
                      name="name"
                      type="text"
                      placeholder="Your full name"
                      value={form.name}
                      onChange={handleChange}
                      maxLength={100}
                      required
                    />
                  </label>

                  <label>
                    Email address *
                    <input
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={handleChange}
                      maxLength={254}
                      required
                    />
                  </label>

                  <label>
                    Phone number
                    <input
                      name="phone"
                      type="tel"
                      placeholder="Your phone number"
                      value={form.phone}
                      onChange={handleChange}
                      maxLength={30}
                    />
                  </label>

                  <label>
                    Enquiry type
                    <select
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                    >
                      <option>General enquiry</option>
                      <option>Electricity</option>
                      <option>Gas</option>
                      <option>Water</option>
                      <option>Broadband</option>
                      <option>Solar solutions</option>
                      <option>EV charging</option>
                      <option>Energy efficiency</option>
                      <option>Business enquiry</option>
                      <option>Other</option>
                    </select>
                  </label>

                  <label className="contact-full-width">
                    Your message *
                    <textarea
                      name="message"
                      rows="5"
                      placeholder="Tell us a little about what you need..."
                      value={form.message}
                      onChange={handleChange}
                      maxLength={5000}
                      required
                    />
                  </label>
                </div>

                {errorMessage && (
                  <p
                    role="alert"
                    style={{
                      color: "#c62828",
                      marginTop: "12px",
                    }}
                  >
                    {errorMessage}
                  </p>
                )}

                <button
                  type="submit"
                  className="contact-submit-button"
                  disabled={isSubmitting}
                >
                  {isSubmitting
                    ? "Sending..."
                    : "Send your enquiry"}
                  <span>{isSubmitting ? "..." : "↗"}</span>
                </button>

                <p className="contact-form-disclaimer">
                  Your information should be handled in accordance
                  with our privacy policy.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="contact-final">
        <div className="contact-container">
          <div className="contact-eyebrow contact-light">
            <span />
            A BETTER TOMORROW STARTS HERE
          </div>

          <h2>
            Better choices.
            <br />
            <span>Brighter possibilities.</span>
          </h2>

          <p>
            Explore our solutions and discover a smarter way forward.
          </p>

          <Link href="/services" className="contact-final-button">
            Explore our solutions <span>↗</span>
          </Link>
        </div>
      </section>

    </main>
  );
}
