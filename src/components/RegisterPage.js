import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './RegisterPage.css';

function RegisterPage() {
  const navigate = useNavigate();

  // Optional: State ya form input ( unaweza kutumia hii kwa validation)
  const [formData, setFormData] = useState({
    username: '',
    phone: '',
    email: '',
    vehicle: '',
    password: '',
  });

  const handleChange = (e) => {
    setFormData({ 
      ...formData, 
      [e.target.name]: e.target.value 
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Optional: hapa unaweza tuma kwa backend yako kama uko tayari

    // Redirect to dashboard baada ya register
    navigate('/dashboard');
  };

  return (
    <div className="register-background">
      <h1><span className="red-text">SMART CAR </span> Parking System</h1>
      <div className="register-box">
        <h2>Register</h2>
        <form onSubmit={handleSubmit}>
          <input 
            type="text" 
            name="username" 
            placeholder="Enter your username" 
            value={formData.username}
            onChange={handleChange}
            required 
          />
          <input 
            type="text" 
            name="phone" 
            placeholder="Enter your phone number" 
            value={formData.phone}
            onChange={handleChange}
            required 
          />
          <input 
            type="email" 
            name="email" 
            placeholder="Enter your email" 
            value={formData.email}
            onChange={handleChange}
            required 
          />
          <input 
            type="text" 
            name="vehicle" 
            placeholder="Enter your vehicle number" 
            value={formData.vehicle}
            onChange={handleChange}
            required 
          />
          <input 
            type="password" 
            name="password" 
            placeholder="Enter your password" 
            value={formData.password}
            onChange={handleChange}
            required 
          />
          <button type="submit">Submit</button>
        </form>
        <p className="login-link">
          Already have an account? <Link to="/login">Sign In</Link>
        </p>
      </div>
    </div>
  );
}

export default RegisterPage;
