import React from 'react';

const About = () => {
  return (
    <>
      {/* Hero Section */}
      <header className="text-white text-center py-5" style={{ backgroundColor: '#03346c' }}>
        <div className="container">
          <h1 className="display-5 fw-bold">About People First</h1>
          <p className="lead">Empowering communities through accessible, transparent, and impactful data.</p>
        </div>
      </header>

      {/* About Content */}
      <section className="py-5">
        <div className="container">
          {/* Mission */}
          <div className="row mb-5">
            <div className="col-md-6">
              <h3><i className="fas fa-bullseye text-primary me-2"></i>Our Mission</h3>
              <p>We aim to make government and civic data freely accessible and usable by all. Our platform promotes transparency, supports innovation, and empowers citizens and organizations to solve real-world problems using data.</p>
            </div>
            <div className="col-md-6">
              <img src="https://via.placeholder.com/500x300" alt="Mission" className="img-fluid rounded shadow" />
            </div>
          </div>

          {/* Vision */}
          <div className="row mb-5 align-items-center">
            <div className="col-md-6 order-md-2">
              <h3><i className="fas fa-eye text-success me-2"></i>Our Vision</h3>
              <p>To build a future where data is a cornerstone of informed decision-making, open governance, and social innovation—led by the people, for the people.</p>
            </div>
            <div className="col-md-6 order-md-1">
              <img src="https://via.placeholder.com/500x300" alt="Vision" className="img-fluid rounded shadow" />
            </div>
          </div>

          {/* Team */}
          <div className="text-center mb-4">
            <h3><i className="fas fa-users text-warning me-2"></i>Meet the Team</h3>
            <p className="mb-4">We are a diverse group of data scientists, civic tech enthusiasts, and public policy advocates.</p>
          </div>

          <div className="row g-4">
            <div className="col-md-4 text-center">
              <img src="https://via.placeholder.com/150" className="rounded-circle mb-3" alt="Team Member" />
              <h5>Alex Kumar</h5>
              <p className="text-muted">Project Lead</p>
            </div>
            <div className="col-md-4 text-center">
              <img src="https://via.placeholder.com/150" className="rounded-circle mb-3" alt="Team Member" />
              <h5>Meena Patel</h5>
              <p className="text-muted">Data Analyst</p>
            </div>
            <div className="col-md-4 text-center">
              <img src="https://via.placeholder.com/150" className="rounded-circle mb-3" alt="Team Member" />
              <h5>Ravi Desai</h5>
              <p className="text-muted">Community Coordinator</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
