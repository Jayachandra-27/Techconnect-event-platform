import { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    role: "student"
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSignup = async () => {
    try {
      await API.post("users/signup/", form);
      alert("Signup successful!");
      navigate("/login");
    } catch (err) {
      console.log(err);
      alert("Signup failed");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">Create Account</h2>
        <p className="auth-subtitle">Join the EventHub community</p>

        <div className="form-group">
          <label>Username</label>
          <input
            className="auth-input"
            name="username"
            placeholder="Choose a username"
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Email Address</label>
          <input
            className="auth-input"
            name="email"
            type="email"
            placeholder="name@example.com"
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            className="auth-input"
            name="password"
            type="password"
            placeholder="••••••••"
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>I am a...</label>
          <select name="role" className="auth-input" onChange={handleChange}>
            <option value="student">Student</option>
            <option value="organiser">Organiser</option>
          </select>
        </div>

        <button className="auth-submit-btn" onClick={handleSignup}>
          Sign Up
        </button>

        <p className="auth-footer">
          Already have an account? <a href="/login">Login</a>
        </p>
      </div>
    </div>
  );
}

export default Signup;