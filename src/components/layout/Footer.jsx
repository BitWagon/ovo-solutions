
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import "./Footer.css";

export default function Footer() {
  const pathname = usePathname();

  // These two pages already contain their own footer.
  // We will migrate them to the shared footer later.
  if (pathname === "/" || pathname === "/electricity") {
    return null;
  }

  return (
    <footer className="evergreen-footer">
      <div className="evergreen-footer-main">
        <div className="evergreen-footer-brand">
          <Link href="/" className="evergreen-footer-logo">
            <span className="evergreen-footer-symbol">e</span>
            <span>
              EVERGREEN
              <small>ENERGY &amp; SOLUTIONS</small>
            </span>
          </Link>

          <p>
            A fresh perspective on energy, technology
            and a more sustainable future.
          </p>

          <Link href="/contact" className="evergreen-footer-cta">
            Let's talk ↗
          </Link>
        </div>

        <div className="evergreen-footer-column">
          <h3>EXPLORE</h3>
          <Link href="/">Home</Link>
          <Link href="/about">About Us</Link>
          <Link href="/why-evergreen">Why Evergreen</Link>
          <Link href="/insights">Insights</Link>
          <Link href="/faq">FAQs</Link>
        </div>

        <div className="evergreen-footer-column">
          <h3>OUR SOLUTIONS</h3>
          <Link href="/services">All Solutions</Link>
          <Link href="/electricity">Electricity</Link>
          <Link href="/gas">Gas</Link>
          <Link href="/water">Water</Link>
          <Link href="/broadband">Broadband</Link>
          <Link href="/solar">Solar Solutions</Link>
          <Link href="/ev-charging">EV Charging</Link>
          <Link href="/energy-efficiency">Energy Efficiency</Link>
        </div>

        <div className="evergreen-footer-column">
          <h3>GET IN TOUCH</h3>
          <Link href="/contact">Contact Us</Link>
          <Link href="/faq">Help &amp; FAQs</Link>
          <p>Have a question? Our team would love to hear from you.</p>
        </div>
      </div>

      <div className="evergreen-footer-bottom">
        <p>
          © {new Date().getFullYear()} Evergreen Energy &amp; Solutions.
          All rights reserved.
        </p>

        <Link href="/">BACK TO HOME ↑</Link>
      </div>
    </footer>
  );
}
