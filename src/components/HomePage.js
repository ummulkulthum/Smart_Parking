// import React from 'react';
import './HomePage.css';

function HomePage() {
  return (
    <div className="homepage-container">
      <div className="main-content">
        <header className="navbar">
          <div className="logo">SMART CAR PARKING SYSTEM</div>
          <nav className="sidebar-nav">
            <a href="/">Home</a>
            <a href="/services">Services</a>
            <a href="/about">About Us</a>  
            <a href="/login">Login</a>
          </nav>
        </header>
        <section className="hero">
      <div className="hero-left">
        <div className="hero-content">
          <h1>Smart Car Parking System<span className="dot">.</span></h1>
          <p>
            Simplifying your parking experience through smart technology. <br />
            Book, park, and manage with ease.
          </p>
          <a href="/register" className="cta-button">Get Started</a>
        </div>
      </div>
      <div className="hero-right">
        <img src="img/Car5.jpg" alt="Smart Car Parking" />
      </div>
    </section>

        <section className="info">
          <h2>Why Choose Smart Car Parking?</h2>
          <div className="info-grid">
            <div className="info-card">
            <img
            src="/img/Car3.jpg"
            ait="Real-time Availability icon"
            className="info-icon"
            loading="lazy"
            />
              <h3>Real-time Availability</h3>
              <p>Know which slots are free before you arrive.</p>
            </div>
            <div className="info-card">
            <img
                src="/img/Car1.jpg"
                alt="Easy Booking icon"
                className="info-icon"
                loading="lazy"
              />
              <h3>Easy Booking</h3>
              <p>Reserve parking in advance through your device.</p>
            </div>
            <div className="info-card">
            <img
                src="/img/Car2.jpg"
                alt="Secure Entry icon"
                className="info-icon"
                loading="lazy"
              />
              <h3>Secure Entry</h3>
              <p>Automated gates and verified access ensure safety.</p>
            </div>
          </div>
        </section>

        <footer className="footer">
          <p>© {new Date().getFullYear()} Smart Parking System. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}

export default HomePage;
