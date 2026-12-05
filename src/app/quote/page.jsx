
"use client";

import { useState } from "react";
import Link from "next/link";
import "./quote.css";

const services = [
  "Electricity",
  "Gas",
  "Water",
  "Broadband",
  "Solar Solutions",
  "EV Charging",
  "Energy Efficiency",
];

export default function QuotePage() {
  const [form, setForm] = useState({
    service: "",
    customerType: "Home",
    postcode: "",
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setStatus("");
    setErrorMessage("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to submit your enquiry."
        );
      }

      setStatus("success");
    } catch (error) {
      console.error("Quote submission error:", error);

      setErrorMessage(
        error.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="quote-page">
      <section className="quote-hero">
        <div className="quote-hero-overlay" />

        <div className="quote-container quote-hero-content">
          <div className="quote-eyebrow quote-light">
            <span />
            YOUR NEXT STEP STARTS HERE
          </div>

          <h1>
            Explore your options.
            <br />
            <span>Find your way forward.</span>
          </h1>

          <p>
            Tell us what you are looking for and explore
            energy and technology solutions for your
            home or business.
          </p>

          <div className="quote-hero-bottom">
            <span>OVO SOLUTIONS</span>
            <span>LET'S EXPLORE YOUR OPTIONS ↓</span>
          </div>
        </div>
      </section>

      <section className="quote-intro">
        <div className="quote-container quote-intro-grid">
          <div>
            <div className="quote-eyebrow">
              <span />
              REQUEST AN ENQUIRY
            </div>

            <h2>
              A clearer picture.
              <br />
              <span>Better possibilities.</span>
            </h2>
          </div>

          <p>
            Every home and business has different needs.
            Share a few details about what you are
            interested in and take the next step towards
            understanding your options.
          </p>
        </div>
      </section>

      <section className="quote-form-section">
        <div className="quote-container quote-form-layout">
          <aside className="quote-form-sidebar">
            <div className="quote-eyebrow">
              <span />
              LET'S GET STARTED
            </div>

            <h2>
              Tell us a little
              <br />
              <span>about your needs.</span>
            </h2>

            <p>
              Complete the form with your details and
              the service you would like to explore.
            </p>

            <div className="quote-sidebar-card">
              <span>01</span>
              <div>
                <h3>Choose a service</h3>
                <p>Tell us what interests you.</p>
              </div>
            </div>

            <div className="quote-sidebar-card">
              <span>02</span>
              <div>
                <h3>Share your details</h3>
                <p>Give us some basic information.</p>
              </div>
            </div>

            <div className="quote-sidebar-card">
              <span>03</span>
              <div>
                <h3>Explore your options</h3>
                <p>Take the next step with OVO Solutions.</p>
              </div>
            </div>
          </aside>

          <div className="quote-form-card">
            {status === "success" ? (
              <div className="quote-success">
                <span className="quote-success-icon">✓</span>

                <h2>Thank you for your enquiry!</h2>

                <p>
                  Your quote request has been submitted
                  successfully. Our team has received your
                  details.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setForm({
                      service: "",
                      customerType: "Home",
                      postcode: "",
                      name: "",
                      email: "",
                      phone: "",
                      message: "",
                    });
                    setStatus("");
                    setErrorMessage("");
                  }}
                >
                  Submit another enquiry
                </button>

                <Link href="/contact">
                  Contact OVO Solutions ↗
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="quote-form-heading">
                  <span>YOUR ENQUIRY</span>
                  <h2>Let's find out what you need.</h2>
                  <p>Fields marked with * are required.</p>
                </div>

                <div className="quote-field">
                  <label htmlFor="service">
                    Which service interests you? *
                  </label>

                  <select
                    id="service"
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a service</option>

                    {services.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="quote-field">
                  <label>Are you enquiring for?</label>

                  <div className="quote-choice-group">
                    <label
                      className={
                        form.customerType === "Home"
                          ? "quote-choice active"
                          : "quote-choice"
                      }
                    >
                      <input
                        type="radio"
                        name="customerType"
                        value="Home"
                        checked={form.customerType === "Home"}
                        onChange={handleChange}
                      />
                      Home
                    </label>

                    <label
                      className={
                        form.customerType === "Business"
                          ? "quote-choice active"
                          : "quote-choice"
                      }
                    >
                      <input
                        type="radio"
                        name="customerType"
                        value="Business"
                        checked={form.customerType === "Business"}
                        onChange={handleChange}
                      />
                      Business
                    </label>
                  </div>
                </div>

                <div className="quote-field">
                  <label htmlFor="postcode">Postcode *</label>

                  <input
                    id="postcode"
                    name="postcode"
                    type="text"
                    placeholder="Enter your postcode"
                    value={form.postcode}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="quote-divider" />

                <div className="quote-form-heading">
                  <span>YOUR DETAILS</span>
                  <h2>How can we contact you?</h2>
                </div>

                <div className="quote-input-grid">
                  <div className="quote-field">
                    <label htmlFor="name">Full name *</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Your full name"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="quote-field">
                    <label htmlFor="email">Email address *</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="quote-field quote-full-width">
                    <label htmlFor="phone">Phone number</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="Your phone number"
                      value={form.phone}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="quote-field quote-full-width">
                    <label htmlFor="message">
                      Additional information
                    </label>

                    <textarea
                      id="message"
                      name="message"
                      rows="5"
                      placeholder="Tell us a little more about your requirements..."
                      value={form.message}
                      onChange={handleChange}
                    />
                  </div>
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
                  className="quote-submit-button"
                  disabled={isSubmitting}
                >
                  {isSubmitting
                    ? "Submitting..."
                    : "Continue your enquiry"}
                  <span>{isSubmitting ? "..." : "↗"}</span>
                </button>

                <p className="quote-disclaimer">
                  Your information should be handled in
                  accordance with our privacy policy.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="quote-final">
        <div className="quote-container">
          <div className="quote-eyebrow quote-light">
            <span />
            HERE WHEN YOU NEED US
          </div>

          <h2>
            Have a question?
            <br />
            <span>Let's talk.</span>
          </h2>

          <p>
            Get in touch with OVO Solutions and discover
            a clearer way forward.
          </p>

          <Link href="/contact" className="quote-final-button">
            Contact our team <span>↗</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
