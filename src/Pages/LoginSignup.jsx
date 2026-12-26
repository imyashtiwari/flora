import React, { useState } from 'react';
import './CSS/LoginSignup.css';

const LoginSignup = () => {
  const [mode, setMode] = useState('signup'); // 'signup' | 'login'
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    agree: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(mode === 'signup' ? 'Sign Up Data:' : 'Login Data:', formData);
  };

  const isSignUp = mode === 'signup';

  return (
    <div className="loginsignup">
      <div className="loginsignup-container">
        <div className="loginsignup-header">
          <span className="loginsignup-badge">FLORA ✦</span>
          <h1>{isSignUp ? 'Create Account' : 'Welcome Back'}</h1>
          <p>
            {isSignUp
              ? 'Join Flora for curated pastel edits & early access.'
              : 'Sign in to continue your Flora shopping experience.'}
          </p>
        </div>

        <form className="loginsignup-fields" onSubmit={handleSubmit}>
          {isSignUp && (
            <div className="loginsignup-input-group">
              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                type="text"
                name="name"
                placeholder="Your lovely name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
          )}

          <div className="loginsignup-input-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="loginsignup-input-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              name="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          {isSignUp && (
            <label className="loginsignup-agree">
              <input
                type="checkbox"
                name="agree"
                checked={formData.agree}
                onChange={handleChange}
                required
              />
              <span>
                By continuing, I agree to the <strong>Terms of Use</strong> &amp;{' '}
                <strong>Privacy Policy</strong>.
              </span>
            </label>
          )}

          <button type="submit" className="loginsignup-btn">
            {isSignUp ? 'Continue' : 'Login'}
          </button>
        </form>

        <p className="loginsignup-toggle">
          {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
          <span onClick={() => setMode(isSignUp ? 'login' : 'signup')}>
            {isSignUp ? 'Login here' : 'Sign up here'}
          </span>
        </p>
      </div>
    </div>
  );
};

export default LoginSignup;
