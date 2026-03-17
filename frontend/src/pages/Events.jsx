import { useEffect, useState } from "react";
import API from "../api/axios";
import { Link } from "react-router-dom";

function Events() {
  const role = localStorage.getItem("role");
  const [events, setEvents] = useState([]);

  useEffect(() => {
    API.get("events/")
      .then((res) => setEvents(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="events-page">
      <header className="events-header">
        <h1>Upcoming Events</h1>
        {role === "organiser" && (
          <Link to="/create-event">
            <button className="create-btn">+ Create New Event</button>
          </Link>
        )}
      </header>

      <div className="events-grid">
        {events.length > 0 ? (
          events.map((event) => (
            <div key={event.id} className="event-card">
              <div className="event-badge">{event.technology}</div>
              <h3 className="event-card-title">{event.title}</h3>
              <p className="event-card-description">
                Learn the latest trends in {event.technology}.
              </p>
              <Link to={`/events/${event.id}`} className="view-details-link">
                View Details →
              </Link>
            </div>
          ))
        ) : (
          <p className="no-events">No events available at the moment.</p>
        )}
      </div>
    </div>
  );
}

export default Events;