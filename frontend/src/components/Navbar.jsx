import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function Navbar() {
  const navigate = useNavigate();
  const [token, setToken] = useState(null);
  const [role, setRole] = useState(null);

  useEffect(() => {
    setToken(localStorage.getItem("token"));
    setRole(localStorage.getItem("role"));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    setToken(null);
    setRole(null);
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="nav-logo">EventHub</div>
      <div className="nav-links">
        <Link to="/" className="nav-item">Home</Link>
        <Link to="/events" className="nav-item">Events</Link>

        {role === "organizer" && (
          <Link to="/create-event" className="nav-item special">Create Event</Link>
        )}

        {token ? (
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        ) : (
          <div className="auth-group">
            <Link to="/login" className="nav-item">Login</Link>
            <Link to="/signup" className="signup-btn">Signup</Link>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;