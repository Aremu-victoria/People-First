import React from 'react';
import { Link } from 'react-router-dom';

const Register = () => {
  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100 bg-light">
      <div className="card shadow-sm p-4" style={{ width: '100%', maxWidth: 500 }}>
        <h3 className="text-center mb-4 text-primary">Join PeopleFirst</h3>
        <form>
          <div className="mb-3">
            <label htmlFor="fullName" className="form-label">Full Name</label>
            <input type="text" className="form-control" id="fullName" placeholder="John Doe" required />
          </div>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">Email Address</label>
            <input type="email" className="form-control" id="email" placeholder="you@example.com" required />
          </div>
          <div className="mb-3">
            <label htmlFor="password" className="form-label">Password</label>
            <input type="password" className="form-control" id="password" placeholder="••••••••" required />
          </div>
          <div className="mb-3">
            <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
            <input type="password" className="form-control" id="confirmPassword" placeholder="••••••••" required />
          </div>
          <div className="mb-3 form-check">
            <input type="checkbox" className="form-check-input" id="terms" required />
            <label className="form-check-label" htmlFor="terms">
              I agree to the <a href="#" className="text-decoration-none">Terms & Conditions</a>
            </label>
          </div>
          <div className="d-grid mb-3">
            <button type="submit" className="btn btn-primary">Register</button>
          </div>
          <div className="text-center">
            <small>Already have an account? <Link to="/login" className="text-decoration-none">Login here</Link></small>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;
