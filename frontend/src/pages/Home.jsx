import React from "react";
import { Link } from "react-router-dom";
// import "./index.css";

function Home() {
  const role = localStorage.getItem("role");
  const token = localStorage.getItem("token");

  return (
    <div className="home-page-container">
      {/* Hero Section */}
      <section className="hero-section">
        <h1 className="hero-title">Elevate Your Learning with <span className="text-gradient">EventHub</span></h1>
        <p className="hero-subtitle">
          Discover workshops, tech talks, and seminars. Connect with industry experts and grow your network.
        </p>
        
        <div className="hero-buttons">
          <Link to="/events" className="primary-btn">Explore Events</Link>
          {!token && <Link to="/signup" className="secondary-btn">Join Now</Link>}
        </div>
      </section>

      {/* Quick Stats/Status */}
      <div className="home-grid">
        <div className="home-card status-card">
          <h3 className="card-label">Server Status</h3>
          <p className="home-status">System Operational</p>
        </div>

        <div className="home-card info-card">
          <h3 className="card-label">Upcoming Opportunities</h3>
          <p className="card-text">Check out the latest tech workshops added today.</p>
          <Link to="/events" className="card-link">View All →</Link>
        </div>

        {role === "organiser" && (
          <div className="home-card action-card">
            <h3 className="card-label">Organiser Panel</h3>
            <p className="card-text">Ready to host a new event?</p>
            <Link to="/create-event" className="card-link">Create Event →</Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;