import { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleLogin = async () => {
    try {
      const res = await API.post("users/login/", form);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);

      // Using window.location.href ensures a full refresh to update the Navbar state
      window.location.href = "/events";
    } catch (err) {
      console.log(err);
      alert("Invalid credentials");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">Welcome Back</h2>
        <p className="auth-subtitle">Login to manage your events</p>
        
        <div className="form-group">
          <label>Username</label>
          <input
            className="auth-input"
            name="username"
            placeholder="Enter your username"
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

        <button className="auth-submit-btn" onClick={handleLogin}>
          Login
        </button>
        
        <p className="auth-footer">
          Don't have an account? <a href="/signup">Sign up</a>
        </p>
      </div>
    </div>
  );
}

export default Login;