import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './LoginPage.css';

function LoginPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    // Check if it's admin
    if (username === 'admin' && password === 'admin1234') {
      navigate('/admin'); // Redirect to admin page
    } 
    // Check if it's a normal user (non-empty fields)
    else if (username !== '' && password !== '') {
      navigate('/dashboard'); // Redirect to user dashboard
    } 
    else {
      alert("Invalid username or password");
    }
  };

  return (
    <div className="login-container">
      <div className="login-image">
        <img src="/img/log.png" alt="Car Login" />
      </div>
      <div className="login-form">
        <h2>Welcome Back</h2>
        <p>Please login to your account</p>
        <input
          type="text"
          placeholder="User name / Email"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <div className="forgot-link">
          <a href="#">Forgot password?</a>
        </div>
        <button className="login-btn" onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
}

export default LoginPage;
