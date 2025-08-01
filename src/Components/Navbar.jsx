import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center fw-bold" to="/">
          <img src="/WhatsApp Image 2025-07-08 at 15.42.25_ca44b33c.jpg" alt="logo" width="50" />
        </Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse justify-content-center" id="navMenu">
          <ul className="navbar-nav me-3">
            <li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/opportunity">Opportunity</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/contact">Contact</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/about">About</Link></li>
          </ul>
        </div>
        <Link className="btn btn-outline-primary me-2" to="/login">Login</Link>
        <Link className="btn text-light me-2" style={{ backgroundColor: '#03346c' }} to="/register">Register</Link>
      </div>
    </nav>
  );
};

export default Navbar;
