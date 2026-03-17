import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../api/axios";

function EventDetails() {
  const { id } = useParams();
  const role = localStorage.getItem("role");
  const token = localStorage.getItem("token");

  const [event, setEvent] = useState(null);
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");
  const [isRegistered, setIsRegistered] = useState(false);
  const [loading, setLoading] = useState(true);

  // Fetch Event Data and Registration Status
  useEffect(() => {
    const fetchEventData = async () => {
      try {
        const res = await API.get(`events/${id}/`);
        setEvent(res.data);
        // Assuming backend returns is_registered boolean
        setIsRegistered(res.data.is_registered || false);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching event:", err);
        setLoading(false);
      }
    };

    const fetchComments = async () => {
      try {
        const res = await API.get(`comments/${id}/`);
        setComments(res.data);
      } catch (err) {
        console.error("Error fetching comments:", err);
      }
    };

    fetchEventData();
    fetchComments();
  }, [id]);

  const handleRegister = async () => {
    try {
      await API.post("registrations/register/", { event: id });
      alert("Registered successfully!");
      setIsRegistered(true); // Disable button immediately
    } catch (err) {
      alert(err.response?.data?.detail || "Registration failed");
    }
  };

  const handleComment = async () => {
    try {
      await API.post("comment/", { event: id, text: text });
      setText("");
      // Refresh comments
      const res = await API.get(`comments/${id}/`);
      setComments(res.data);
    } catch (err) {
      console.error("Error posting comment:", err);
    }
  };

  if (loading) return <div className="loading-state">Loading event details...</div>;
  if (!event) return <div className="error-state">Event not found.</div>;

  return (
    <div className="details-container">
      <div className="details-card">
        {/* Header Section */}
        <div className="details-header">
          <span className="tech-badge">{event.technology}</span>
          <h1>{event.title}</h1>
        </div>

        <div className="details-grid">
          {/* Left Column: Description */}
          <div className="details-main">
            <h3>About this Event</h3>
            <p className="description-text">{event.description}</p>
          </div>

          {/* Right Column: Meta Info */}
          <div className="details-info-panel">
            <div className="info-item">
              <strong>Speaker</strong>
              <span>{event.speaker}</span>
            </div>
            <div className="info-item">
              <strong>Venue</strong>
              <span>{event.venue}</span>
            </div>
            <div className="info-item">
              <strong>Date</strong>
              <span>{new Date(event.event_date).toLocaleString()}</span>
            </div>

            {/* Registration Logic */}
            {token && role === "student" && (
              <button 
                className={isRegistered ? "registered-btn" : "register-btn"} 
                onClick={handleRegister}
                disabled={isRegistered}
              >
                {isRegistered ? "✓ Already Registered" : "Register for Event"}
              </button>
            )}
            
            {!token && (
              <p className="login-warning">
                <Link to="/login">Login</Link> as a student to register.
              </p>
            )}
          </div>
        </div>

        <hr className="details-divider" />

        {/* Discussion Section */}
        <div className="comments-section">
          <h3>Discussion ({comments.length})</h3>

          <div className="comment-list">
            {comments.length > 0 ? (
              comments.map((c) => (
                <div key={c.id} className="comment-item">
                  <div className="comment-user">{c.username}</div>
                  <p className="comment-text">{c.text}</p>
                </div>
              ))
            ) : (
              <p className="no-comments">No comments yet. Be the first to ask a question!</p>
            )}
          </div>

          {token ? (
            <div className="comment-input-group">
              <textarea
                className="comment-textarea"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Write a comment..."
              />
              <button 
                className="comment-submit-btn" 
                onClick={handleComment} 
                disabled={!text.trim()}
              >
                Post Comment
              </button>
            </div>
          ) : (
            <p className="login-prompt">
              Please <Link to="/login">login</Link> to post a comment.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default EventDetails;