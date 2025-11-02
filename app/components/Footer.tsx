"use client";

import React, { useState } from "react";
import "./Footer.css";

const Footer: React.FC = () => {
  const [email, setEmail] = useState("");
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Subscribe email:", email);
    setEmail("");
  };

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  return (
    <footer className="footer">
      {/* ============ DESKTOP FOOTER ============ */}
      <div className="footer-desktop">
        <div className="footer-rectangle"></div>

        {/* Top Section - Newsletter & Contact */}
        <div className="footer-top-section">
          {/* Left - Newsletter */}
          <div className="newsletter-block">
            <h3 className="section-heading">BE THE FIRST TO KNOW</h3>
            <p className="section-subtitle">Sign up for updates from mettā muse.</p>
            
            <form className="subscribe-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                placeholder="Enter your e-mail..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="email-input"
                required
              />
              <button type="submit" className="subscribe-btn">SUBSCRIBE</button>
            </form>
          </div>

          {/* Right - Contact & Currency */}
          <div className="contact-block">
            <div className="contact-group">
              <h3 className="section-heading">CONTACT US</h3>
              <p className="contact-phone">+44 221 133 5360</p>
              <p className="contact-email">customercare@mettamuse.com</p>
            </div>

            <div className="currency-group">
              <h3 className="section-heading">CURRENCY</h3>
              <div className="currency-wrapper">
                <div className="currency-selector">
                  <img 
                    src="/images/USA.png" 
                    alt="USA Flag" 
                    className="flag-icon" 
                  />
                  <span className="currency-code">USD</span>
                </div>
                <p className="currency-note">
                  Transactions will be completed in Euros and a currency reference is available on hover.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Divider Line */}
        <div className="divider-line"></div>

        {/* Bottom Section - Links & Payment */}
        <div className="footer-bottom-section">
          {/* Left Column - Brand & Links */}
          <div className="footer-column">
            <h4 className="brand-name">mettā muse</h4>
            <nav className="footer-nav">
              <a href="#" className="nav-link">About Us</a>
              <a href="#" className="nav-link">Stories</a>
              <a href="#" className="nav-link">Artisans</a>
              <a href="#" className="nav-link">Boutiques</a>
              <a href="#" className="nav-link">Contact Us</a>
              <a href="#" className="nav-link">EU Compliances Docs</a>
            </nav>
          </div>

          {/* Middle Column - Quick Links */}
          <div className="footer-column">
            <h4 className="column-heading">QUICK LINKS</h4>
            <nav className="footer-nav">
              <a href="#" className="nav-link">Orders & Shipping</a>
              <a href="#" className="nav-link">Join/Login as a Seller</a>
              <a href="#" className="nav-link">Payment & Pricing</a>
              <a href="#" className="nav-link">Return & Refunds</a>
              <a href="#" className="nav-link">FAQs</a>
              <a href="#" className="nav-link">Privacy Policy</a>
              <a href="#" className="nav-link">Terms & Conditions</a>
            </nav>
          </div>

          {/* Right Column - Follow & Payment */}
          <div className="footer-column">
            <div className="follow-us-block">
              <h4 className="column-heading">FOLLOW US</h4>
              <div className="social-links">
                <a href="#" className="social-link" title="Instagram">
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M4.70171 0.0479998C3.85029 0.0868569 3.26857 0.221714 2.75886 0.420571C2.23314 0.624 1.78743 0.898286 1.34171 1.34286C0.898286 1.78743 0.624 2.23429 0.420571 2.76C0.221714 3.26857 0.0868569 3.85029 0.0479998 4.70171C0.00914265 5.55429 0 5.82743 0 8C0 10.1726 0.00914265 10.4457 0.0479998 11.2983C0.0868569 12.1497 0.221714 12.7314 0.420571 13.2411C0.624 13.7669 0.898286 14.2126 1.34286 14.6583C1.78743 15.1017 2.23429 15.376 2.76 15.5806C3.26857 15.7783 3.85029 15.912 4.70171 15.952C5.55543 15.9909 5.82743 16 8 16C10.1726 16 10.4457 15.9909 11.2983 15.952C12.1497 15.9131 12.7314 15.7783 13.2411 15.5806C13.7669 15.3749 14.2126 15.1017 14.6583 14.6571C15.1017 14.2126 15.376 13.7657 15.5806 13.24C15.7783 12.7314 15.912 12.1497 15.952 11.2983C15.9909 10.4446 16 10.1726 16 8C16 5.82743 15.9909 5.55429 15.952 4.70171C15.9131 3.85029 15.7783 3.26857 15.5806 2.75886C15.3795 2.22494 15.0644 1.74131 14.6571 1.34171C14.2126 0.898286 13.7657 0.624 13.24 0.420571C12.7314 0.221714 12.1497 0.0868569 11.2983 0.0479998C10.4457 0.00914265 10.1726 0 8 0C5.82743 0 5.55429 0.00914265 4.70171 0.0479998ZM3.89143 8C3.89143 9.08966 4.3243 10.1347 5.0948 10.9052C5.86531 11.6757 6.91034 12.1086 8 12.1086C9.08966 12.1086 10.1347 11.6757 10.9052 10.9052C11.6757 10.1347 12.1086 9.08966 12.1086 8C12.1086 6.91034 11.6757 5.86531 10.9052 5.0948C10.1347 4.3243 9.08966 3.89143 8 3.89143C6.91034 3.89143 5.86531 4.3243 5.0948 5.0948C4.3243 5.86531 3.89143 6.91034 3.89143 8ZM8 10.6663C7.29286 10.6663 6.61468 10.3854 6.11465 9.88535C5.61463 9.38532 5.33371 8.70714 5.33371 8C5.33371 7.29286 5.61463 6.61468 6.11465 6.11465C6.61468 5.61463 7.29286 5.33371 8 5.33371C8.70714 5.33371 9.38532 5.61463 9.88535 6.11465C10.3854 6.61468 10.6663 7.29286 10.6663 8C10.6663 8.70714 10.3854 9.38532 9.88535 9.88535C9.38532 10.3854 8.70714 10.6663 8 10.6663ZM13.6 3.44C13.6 3.56607 13.5752 3.6909 13.5269 3.80738C13.4787 3.92385 13.408 4.02968 13.3188 4.11882C13.2297 4.20797 13.1238 4.27868 13.0074 4.32692C12.8909 4.37517 12.7661 4.4 12.64 4.4C12.5139 4.4 12.3891 4.37517 12.2726 4.32692C12.1562 4.27868 12.0503 4.20797 11.9612 4.11882C11.872 4.02968 11.8013 3.92385 11.7531 3.80738C11.7048 3.6909 11.68 3.56607 11.68 3.44C11.68 3.18539 11.7811 2.94121 11.9612 2.76118C12.1412 2.58114 12.3854 2.48 12.64 2.48C12.8946 2.48 13.1388 2.58114 13.3188 2.76118C13.4989 2.94121 13.6 3.18539 13.6 3.44Z"
      fill="white"
    />
  </svg>
</a>

                <a href="#" className="social-link" title="LinkedIn" aria-label="LinkedIn">
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="social-icon-svg social-icon-linkedin"
    >
      <path
        d="M16 0C16.5304 0 17.0391 0.210714 17.4142 0.585786C17.7893 0.960859 18 1.46957 18 2V16C18 16.5304 17.7893 17.0391 17.4142 17.4142C17.0391 17.7893 16.5304 18 16 18H2C1.46957 18 0.960859 17.7893 0.585786 17.4142C0.210714 17.0391 0 16.5304 0 16V2C0 1.46957 0.210714 0.960859 0.585786 0.585786C0.960859 0.210714 1.46957 0 2 0H16ZM15.5 15.5V10.2C15.5 9.33539 15.1565 8.5062 14.5452 7.89483C13.9338 7.28346 13.1046 6.94 12.24 6.94C11.39 6.94 10.4 7.46 9.92 8.24V7.13H7.13V15.5H9.92V10.57C9.92 9.8 10.54 9.17 11.31 9.17C11.6813 9.17 12.0374 9.3175 12.2999 9.58005C12.5625 9.8426 12.71 10.1987 12.71 10.57V15.5H15.5ZM3.88 5.56C4.32556 5.56 4.75288 5.383 5.06794 5.06794C5.383 4.75288 5.56 4.32556 5.56 3.88C5.56 2.95 4.81 2.19 3.88 2.19C3.43178 2.19 3.00193 2.36805 2.68499 2.68499C2.36805 3.00193 2.19 3.43178 2.19 3.88C2.19 4.81 2.95 5.56 3.88 5.56ZM5.27 15.5V7.13H2.5V15.5H5.27Z"
        fill="white"
      />
    </svg>
  </a>
              </div>
            </div>

            <div className="payment-block">
              <h4 className="column-heading">mettā muse ACCEPTS</h4>
              <div className="payment-methods">
                <div className="payment-card">
                  <img 
                    src="/images/Gpay.jpg" 
                    alt="Google Pay" 
                    className="payment-img"
                  />
                </div>
                <div className="payment-card">
                  <img 
                    src="/images/mastercard.jpg" 
                    alt="Mastercard" 
                    className="payment-img"
                  />
                </div>
                <div className="payment-card">
                  <img 
                    src="/images/paypal.png" 
                    alt="PayPal" 
                    className="payment-img"
                  />
                </div>
                <div className="payment-card">
                  <img 
                    src="/images/Amex.jpg" 
                    alt="American Express" 
                    className="payment-img"
                  />
                </div>
                <div className="payment-card">
                  <img 
                    src="/images/Applepay.jpg" 
                    alt="Apple Pay" 
                    className="payment-img"
                  />
                </div>
                <div className="payment-card">
                  <img 
                    src="/images/visa.png" 
                    alt="Visa" 
                    className="payment-img"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <p className="footer-copyright">
          Copyright © 2023 mettamuse. All rights reserved.
        </p>
      </div>

      {/* ============ MOBILE FOOTER ============ */}
      <div className="footer-mobile">
        {/* Newsletter Section */}
        <div className="mobile-section">
          <h3 className="mobile-section-heading">BE THE FIRST TO KNOW</h3>
          <p className="mobile-section-subtitle">Sign up for updates from mettā muse.</p>
          
          <form className="mobile-subscribe-form" onSubmit={handleSubscribe}>
            <input
              type="email"
              placeholder="Enter your e-mail..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mobile-email-input"
              required
            />
            <button type="submit" className="mobile-subscribe-btn">SUBSCRIBE</button>
          </form>
        </div>

        {/* Call Us Section */}
        <div className="mobile-section">
          <h3 className="mobile-section-heading">CALL US</h3>
          <p className="mobile-contact-phone">+44 221 133 5360</p>
          <p className="mobile-contact-email">customercare@mettamuse.com</p>
        </div>

        {/* Currency Section */}
        <div className="mobile-section">
          <h3 className="mobile-section-heading">CURRENCY</h3>
          <div className="mobile-currency-selector">
            <img 
              src="/images/USA.png" 
              alt="USA Flag" 
              className="mobile-flag-icon" 
            />
            <span className="mobile-currency-code">USD</span>
          </div>
        </div>

        {/* Collapsible Sections */}
        <div className="mobile-collapsible-sections">
          {/* Mettā Muse Links */}
          <div className="mobile-collapsible-section">
            <button 
              className="mobile-collapsible-header"
              onClick={() => toggleSection("metta")}
            >
              <span>mettā muse</span>
              <span className={`arrow ${expandedSection === "metta" ? "open" : ""}`}>▼</span>
            </button>
            {expandedSection === "metta" && (
              <nav className="mobile-collapsible-content">
                <a href="#" className="mobile-nav-link">About Us</a>
                <a href="#" className="mobile-nav-link">Stories</a>
                <a href="#" className="mobile-nav-link">Artisans</a>
                <a href="#" className="mobile-nav-link">Boutiques</a>
                <a href="#" className="mobile-nav-link">Contact Us</a>
                <a href="#" className="mobile-nav-link">EU Compliances Docs</a>
              </nav>
            )}
          </div>

          {/* Quick Links */}
          <div className="mobile-collapsible-section">
            <button 
              className="mobile-collapsible-header"
              onClick={() => toggleSection("quick")}
            >
              <span>QUICK LINKS</span>
              <span className={`arrow ${expandedSection === "quick" ? "open" : ""}`}>▼</span>
            </button>
            {expandedSection === "quick" && (
              <nav className="mobile-collapsible-content">
                <a href="#" className="mobile-nav-link">Orders & Shipping</a>
                <a href="#" className="mobile-nav-link">Join/Login as a Seller</a>
                <a href="#" className="mobile-nav-link">Payment & Pricing</a>
                <a href="#" className="mobile-nav-link">Return & Refunds</a>
                <a href="#" className="mobile-nav-link">FAQs</a>
                <a href="#" className="mobile-nav-link">Privacy Policy</a>
                <a href="#" className="mobile-nav-link">Terms & Conditions</a>
              </nav>
            )}
          </div>

          {/* Follow Us */}
          <div className="mobile-collapsible-section">
            <button 
              className="mobile-collapsible-header"
              onClick={() => toggleSection("follow")}
            >
              <span>FOLLOW US</span>
              <span className={`arrow ${expandedSection === "follow" ? "open" : ""}`}>▼</span>
            </button>
            {expandedSection === "follow" && (
              <div className="mobile-collapsible-content">
                <div className="mobile-social-links">
                  <a href="#" className="mobile-social-link" title="Instagram">
                    <img 
                      src="/images/insta.jpg" 
                      alt="Instagram" 
                      className="mobile-social-icon-img"
                    />
                  </a>
                  <a href="#" className="mobile-social-link" title="LinkedIn">
                    <img 
                      src="/images/lin.jpg" 
                      alt="LinkedIn" 
                      className="mobile-social-icon-img"
                    />
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Payment Methods - ALWAYS VISIBLE */}
          <div className="mobile-collapsible-section mobile-payment-section">
            <div className="mobile-collapsible-header" style={{cursor: 'default', pointerEvents: 'none'}}>
              <span>mettā muse ACCEPTS</span>
            </div>
            <div className="mobile-collapsible-content mobile-payment-content">
              <div className="mobile-payment-methods">
                <img src="/images/Gpay.jpg" alt="Google Pay" className="mobile-payment-icon" />
                <img src="/images/mastercard.jpg" alt="Mastercard" className="mobile-payment-icon" />
                <img src="/images/paypal.png" alt="PayPal" className="mobile-payment-icon" />
                <img src="/images/Amex.jpg" alt="Amex" className="mobile-payment-icon" />
                <img src="/images/Applepay.jpg" alt="Apple Pay" className="mobile-payment-icon" />
                <img src="/images/visa.png" alt="Visa" className="mobile-payment-icon" />
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Copyright */}
        <p className="mobile-footer-copyright">
          Copyright © 2023 mettamuse. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
