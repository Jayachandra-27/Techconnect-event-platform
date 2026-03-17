import { useEffect, useState } from "react";
import API from "../api/axios";
import { Link } from "react-router-dom";

function Events() {

  const [events, setEvents] = useState([]);

  useEffect(() => {
    API.get("events/")
      .then((res) => setEvents(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div>
      <h2>Events</h2>

      {events.map((event) => (
        <div key={event.id}>
          <Link to={`/events/${event.id}`}>
                <h3>{event.title}</h3>
            </Link>
          <p>{event.technology}</p>
        </div>
      ))}

    </div>
  );
}

export default Events;