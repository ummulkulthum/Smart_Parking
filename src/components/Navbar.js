import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css'; // We'll add CSS next

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <h2 className="logo">SMART CAR PARKING SYSTEM</h2>
        <div className="hamburger" onClick={toggleMenu}>
          &#9776; {/* Hamburger icon */}
        </div>
        <ul className={`nav-links ${isOpen ? 'open' : ''}`}>
          <li><Link to="/" onClick={toggleMenu}>Home</Link></li>
          {/* <li><Link to="/services" onClick={toggleMenu}>Services</Link></li> */}
          <li><Link to="/about" onClick={toggleMenu}>About Us</Link></li>
          <li><Link to="/login" onClick={toggleMenu}>Login</Link></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
