'use client';

import './Header.css';
import { useState } from 'react';
import Image from 'next/image';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

   const GridIcon = () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M14.6667 7.26146V2.72812C14.6667 1.72812 14.24 1.32812 13.18 1.32812H10.4867C9.42667 1.32812 9 1.72812 9 2.72812V7.26146C9 8.26146 9.42667 8.66146 10.4867 8.66146H13.18C14.24 8.66146 14.6667 8.26146 14.6667 7.26146Z" stroke="#EB4C6B" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M14.6667 13.2719V12.0719C14.6667 11.0719 14.24 10.6719 13.18 10.6719H10.4867C9.42667 10.6719 9 11.0719 9 12.0719V13.2719C9 14.2719 9.42667 14.6719 10.4867 14.6719H13.18C14.24 14.6719 14.6667 14.2719 14.6667 13.2719Z" stroke="#EB4C6B" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M7.0026 8.72813V13.2615C7.0026 14.2615 6.57594 14.6615 5.51594 14.6615H2.8226C1.7626 14.6615 1.33594 14.2615 1.33594 13.2615V8.72813C1.33594 7.72813 1.7626 7.32812 2.8226 7.32812H5.51594C6.57594 7.32812 7.0026 7.72813 7.0026 8.72813Z" stroke="#EB4C6B" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M7.0026 2.72812V3.92813C7.0026 4.92813 6.57594 5.32813 5.51594 5.32813H2.8226C1.7626 5.32813 1.33594 4.92813 1.33594 3.92813V2.72812C1.33594 1.72812 1.7626 1.32812 2.8226 1.32812H5.51594C6.57594 1.32812 7.0026 1.72812 7.0026 2.72812Z" stroke="#EB4C6B" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
  return (
    <>
      {/* Grey Strip - Top Announcement Bar (Desktop) / Single Lorem (Mobile) */}
      <div className="grey-strip">
        <div className="strip-content">
          {/* Show all three on desktop, only one on mobile */}
          <div className="strip-item">
            <svg className="strip-icon" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="3" width="5" height="5" stroke="currentColor" strokeWidth="1" />
              <rect x="10" y="3" width="5" height="5" stroke="currentColor" strokeWidth="1" />
              <rect x="17" y="3" width="5" height="5" stroke="currentColor" strokeWidth="1" />
              <rect x="3" y="10" width="5" height="5" stroke="currentColor" strokeWidth="1" />
              <rect x="10" y="10" width="5" height="5" stroke="currentColor" strokeWidth="1" />
              <rect x="17" y="10" width="5" height="5" stroke="currentColor" strokeWidth="1" />
              <rect x="3" y="17" width="5" height="5" stroke="currentColor" strokeWidth="1" />
              <rect x="10" y="17" width="5" height="5" stroke="currentColor" strokeWidth="1" />
              <rect x="17" y="17" width="5" height="5" stroke="currentColor" strokeWidth="1" />
            </svg>
            <div className="strip-item">
            <GridIcon />
            <span className="strip-text">Lorem Ipsum</span>
          </div>
          </div>
          
          {/* Hidden on mobile, visible on desktop */}
          <div className="strip-item strip-item-desktop-only">
            <svg className="strip-icon" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="3" width="5" height="5" stroke="currentColor" strokeWidth="1" />
              <rect x="10" y="3" width="5" height="5" stroke="currentColor" strokeWidth="1" />
              <rect x="17" y="3" width="5" height="5" stroke="currentColor" strokeWidth="1" />
              <rect x="3" y="10" width="5" height="5" stroke="currentColor" strokeWidth="1" />
              <rect x="10" y="10" width="5" height="5" stroke="currentColor" strokeWidth="1" />
              <rect x="17" y="10" width="5" height="5" stroke="currentColor" strokeWidth="1" />
              <rect x="3" y="17" width="5" height="5" stroke="currentColor" strokeWidth="1" />
              <rect x="10" y="17" width="5" height="5" stroke="currentColor" strokeWidth="1" />
              <rect x="17" y="17" width="5" height="5" stroke="currentColor" strokeWidth="1" />
            </svg>
            <div className="strip-item">
            <GridIcon />
            <span className="strip-text">Lorem Ipsum</span>
          </div>
          </div>
          
          {/* Hidden on mobile, visible on desktop */}
          <div className="strip-item strip-item-desktop-only">
            <svg className="strip-icon" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="3" width="5" height="5" stroke="currentColor" strokeWidth="1" />
              <rect x="10" y="3" width="5" height="5" stroke="currentColor" strokeWidth="1" />
              <rect x="17" y="3" width="5" height="5" stroke="currentColor" strokeWidth="1" />
              <rect x="3" y="10" width="5" height="5" stroke="currentColor" strokeWidth="1" />
              <rect x="10" y="10" width="5" height="5" stroke="currentColor" strokeWidth="1" />
              <rect x="17" y="10" width="5" height="5" stroke="currentColor" strokeWidth="1" />
              <rect x="3" y="17" width="5" height="5" stroke="currentColor" strokeWidth="1" />
              <rect x="10" y="17" width="5" height="5" stroke="currentColor" strokeWidth="1" />
              <rect x="17" y="17" width="5" height="5" stroke="currentColor" strokeWidth="1" />
            </svg>
            <div className="strip-item">
            <GridIcon />
            <span className="strip-text">Lorem Ipsum</span>
          </div>
          </div>
        </div>
      </div>

      {/* Main Header with Navigation Tabs */}
      <div className="header-wrapper">
        {/* Header Content */}
        <header className="header">
          {/* Left Section - Hamburger + Logo (Mobile Only) */}
          <div className="header-left">
            {/* Hamburger Menu */}
            <button 
              className="mobile-hamburger" 
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <svg viewBox="0 0 24 24" fill="none">
                <line x1="3" y1="6" x2="21" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <line x1="3" y1="12" x2="21" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <line x1="3" y1="18" x2="21" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>

            {/* Logo Icon - Mobile */}
            <div className="logo-section-mobile">
              <img
                src="images/Logo.png"
                alt="Brand logo icon"
                className="logo-icon"
                width="36"
                height="36"
              />
            </div>
          </div>

          {/* Logo Icon - Desktop */}
          <div className="logo-section">
            <img
              src="images/Logo.png"
              alt="Brand logo icon"
              className="logo-icon"
              width="36"
              height="36"
            />
          </div>

          {/* Logo Text - Center */}
          <div className="logo-text">LOGO</div>

          {/* Icons Group - Right (Includes Profile Icon for Desktop) */}
          <div className="icons-group">
            <button className="icon-btn" aria-label="Search">
              <svg viewBox="0 0 24 24" fill="none">
                <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2" />
                <path d="M21 21L16.5 16.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>

            <button className="icon-btn" aria-label="Wishlist">
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
                  stroke="currentColor"
                  strokeWidth="2"
                />
              </svg>
            </button>

            <button className="icon-btn" aria-label="Shopping bag">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" stroke="currentColor" strokeWidth="2" />
                <path d="M3 6h18M16 10a4 4 0 0 1-8 0" stroke="currentColor" strokeWidth="2" />
              </svg>
            </button>

            {/* Profile Icon - Desktop Only */}
            <button className="icon-btn profile-icon-desktop" aria-label="Profile">
              <svg viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="2" />
                <path d="M6 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" stroke="currentColor" strokeWidth="2" />
              </svg>
            </button>

            {/* Language Selector - Hidden on Mobile */}
            <div className="language-selector">
              <span className="language-text">ENG</span>
              <div className="language-arrow">
                <svg viewBox="0 0 24 24" fill="none" width="12" height="12">
                  <path
                    d="M19 9l-7 7-7-7"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        </header>

        {/* Navigation Tabs - Desktop Only */}
        <nav className="tabs-container">
          <a href="shop" className="tab">SHOP</a>
          <a href="skills" className="tab">SKILLS</a>
          <a href="stories" className="tab">STORIES</a>
          <a href="about" className="tab">ABOUT</a>
          <a href="contact" className="tab">CONTACT US</a>
        </nav>

        {/* Mobile Navigation - Visible Only on Mobile */}
        <nav className="mobile-tabs-container">
          <a href="home" className="mobile-tab">HOME</a>
          <span className="mobile-tab-separator">|</span>
          <a href="shop" className="mobile-tab">SHOP</a>
        </nav>

        {/* Mobile Menu - Opens when hamburger clicked */}
        {menuOpen && (
          <nav className="mobile-menu">
            <a href="shop" className="mobile-menu-item">SHOP</a>
            <a href="skills" className="mobile-menu-item">SKILLS</a>
            <a href="stories" className="mobile-menu-item">STORIES</a>
            <a href="about" className="mobile-menu-item">ABOUT</a>
            <a href="contact" className="mobile-menu-item">CONTACT US</a>
          </nav>
        )}
      </div>
    </>
  );
}
