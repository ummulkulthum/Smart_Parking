import React from 'react';
import './AboutUs.css';

const AboutUs = () => {
  return (
    <div className="about-container">
      {/* Header Section */}
      <section className="about-header">
        <h2>Smart Car Parking System</h2>
        <p>
          Our smart system is designed to allocate parking spots intelligently, restrict access for unauthorized users, and make real-time parking easier and more secure.
        </p>
      </section> {/* Hapa tunafunga header section */}

      {/* Images Row */}
      <section className="about-images">
        {["img/Car9.jpg", "img/Car10.jpg", "img/Car11.jpg", "img/Car6.jpg"].map((src, index) => (
          <div key={index} className="image-box">
            <img src={src} alt={`Smart parking ${index + 1}`} />
          </div>
        ))}
      </section>

      {/* Features Section */}
      <section className="about-idea">
        <div className="idea-text">
          <h3>We ensure secure and organized parking</h3>
          <p>Our system assigns specific parking slots to authorized users like managers while restricting others, reducing confusion and improving security.</p>
          <p>The system uses scanners and sensors to detect and verify vehicles, replacing traditional signage with digital, automated access.</p>
        </div>
        <div className="idea-image">
          <img src="img/logo.png" alt="System" />
          <div>
            <blockquote>“Smart parking, secure access”</blockquote>
            <p>– Project Team Lead</p>
          </div>
        </div>
      </section>

      {/* Empowerment Section */}
      <section className="about-empower">
        <h3>We support smart city initiatives</h3>
        <p>Our project contributes to smart city goals by making urban parking more intelligent, efficient, and technology-driven.</p>
      </section>

      {/* Benefits Section */}
      <section className="about-growth">
        <h3>Benefits of our smart car parking system</h3>
        <p>Our solution enhances user experience and ensures better parking management in real-time.</p>
        <div className="growth-icons">
          <div>
            <span>🅿️</span>
            <p>Slot Allocation</p>
          </div>
          <div>
            <span>🔐</span>
            <p>Access Control</p>
          </div>
          <div>
            <span>📲</span>
            <p>Real-time Monitoring</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
