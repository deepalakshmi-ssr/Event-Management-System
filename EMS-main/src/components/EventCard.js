
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './EventCard.css';

function EventCard({ event }) {

  const navigate = useNavigate();

  const handleRegister = () => {
    navigate('/student-registration/' + event.id);
  };

  return (
    <div className="event-card">

      <h2>{event.title}</h2>

      <p><b>Date:</b> {event.date}</p>

      <p><b>Venue:</b> {event.venue}</p>

      <p>{event.description}</p>

      <button onClick={handleRegister}>
        Register Now
      </button>

    </div>
  );
}

export default EventCard;
