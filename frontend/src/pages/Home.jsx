
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <span className="hero-tag">YOUR CINEMA EXPERIENCE</span>

        <h1>🎬 Welcome to MovieBook</h1>

        <p>Book your favorite movies quickly and easily.</p>

        <div className="hero-buttons">
          <Link to="/movies" className="primary-btn">
            Browse Movies
          </Link>

          <Link to="/login" className="secondary-btn">
            Login
          </Link>

          <Link to="/register" className="secondary-btn">
            Register
          </Link>
        </div>
      </section>

      <section className="features">
        <h2>Why MovieBook?</h2>

        <div className="features-grid">
          <div className="feature-card">
            <span>🎟️</span>
            <h3>Easy Seat Selection</h3>
            <p>Choose your favorite seats effortlessly.</p>
          </div>

          <div className="feature-card">
            <span>🔐</span>
            <h3>Secure Login</h3>
            <p>Access your personal booking account.</p>
          </div>

          <div className="feature-card">
            <span>⚡</span>
            <h3>Fast Booking</h3>
            <p>Book movie tickets in just a few clicks.</p>
          </div>

          <div className="feature-card">
            <span>📋</span>
            <h3>Manage Bookings</h3>
            <p>View your movie bookings anytime.</p>
          </div>
        </div>
      </section>

      <footer className="home-footer">
        © {new Date().getFullYear()} MovieBook
      </footer>
    </div>
  );
}

export default Home;
