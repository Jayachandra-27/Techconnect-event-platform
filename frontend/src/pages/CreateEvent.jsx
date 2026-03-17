import { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

function CreateEvent() {
  const role = localStorage.getItem("role");
  
  if (role !== "organiser") {
    return (
      <div className="auth-container">
        <div className="auth-card" style={{ textAlign: "center" }}>
          <h3 style={{ color: "#ef4444" }}>Access Denied</h3>
          <p style={{ color: "#94a3b8" }}>Only organisers can access this page.</p>
        </div>
      </div>
    );
  }

  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    description: "",
    technology: "",
    speaker: "",
    venue: "",
    mode: "online",
    event_date: "",
    seats: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      const formattedData = {
        ...form,
        seats: Number(form.seats),
        event_date: form.event_date + ":00Z"
      };

      await API.post("events/", formattedData);
      alert("Event created!");
      navigate("/events");
    } catch (err) {
      console.log(err.response?.data);
      alert("Error: " + JSON.stringify(err.response?.data));
    }
  };

  return (
    <div className="create-event-container">
      <div className="create-event-card">
        <h2 className="auth-title">Create New Event</h2>
        <p className="auth-subtitle">Fill in the details to host a new session</p>

        <div className="create-event-form">
          <div className="form-group">
            <label>Event Title</label>
            <input className="auth-input" name="title" placeholder="e.g. React Workshop" onChange={handleChange} />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Technology</label>
              <input className="auth-input" name="technology" placeholder="e.g. Python, JS" onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Speaker</label>
              <input className="auth-input" name="speaker" placeholder="Speaker Name" onChange={handleChange} />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Venue / Link</label>
              <input className="auth-input" name="venue" placeholder="Room 101 or Zoom Link" onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Seats</label>
              <input className="auth-input" name="seats" type="number" placeholder="0" onChange={handleChange} />
            </div>
          </div>

          <div className="form-group">
            <label>Event Date & Time</label>
            <input className="auth-input" name="event_date" type="datetime-local" onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea 
              className="auth-input auth-textarea" 
              name="description" 
              placeholder="What is this event about?" 
              onChange={handleChange} 
            />
          </div>

          <button className="auth-submit-btn" onClick={handleSubmit}>
            Publish Event
          </button>
        </div>
      </div>
    </div>
  );
}

export default CreateEvent;