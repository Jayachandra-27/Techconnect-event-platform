import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../api/axios";

function EventDetails() {
  const { id } = useParams();

  const [event, setEvent] = useState(null);
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");

  // Fetch event details
  useEffect(() => {
    API.get(`events/${id}/`)
      .then(res => setEvent(res.data))
      .catch(err => console.log(err));
  }, [id]);

  // Fetch comments
  useEffect(() => {
    API.get(`events/${id}/comments/`)
      .then(res => setComments(res.data))
      .catch(err => console.log(err));
  }, [id]);

  const handleRegister = async () => {
    try {
      await API.post("registrations/register/", {
        event: id
      });
      alert("Registered successfully!");
    } catch (err) {
      alert(err.response?.data?.detail || "Error");
    }
  };

  const handleComment = async () => {
    try {
      await API.post("events/comment/", {
        event: id,
        text: text
      });

      setText("");

      // 🔥 Refresh comments after adding
      const res = await API.get(`events/${id}/comments/`);
      setComments(res.data);

    } catch (err) {
      console.log(err);
    }
  };

  // AFTER all hooks
  if (!event) return <p>Loading...</p>;

  return (
    <div>
      <h2>{event.title}</h2>
      <p>{event.description}</p>
      <p><b>Technology:</b> {event.technology}</p>
      <p><b>Speaker:</b> {event.speaker}</p>
      <p><b>Venue:</b> {event.venue}</p>
      <p><b>Date:</b> {event.event_date}</p>

      <button onClick={handleRegister}>
        Register
      </button>

      <h3>Comments</h3>

      {comments.map((c) => (
        <div key={c.id}>
          <b>{c.username}</b>
          <p>{c.text}</p>
        </div>
      ))}

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write a comment"
      />

      <button onClick={handleComment}>
        Add Comment
      </button>
    </div>
  );
}

export default EventDetails;