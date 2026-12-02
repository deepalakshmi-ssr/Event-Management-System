
import React from 'react';
import EventCard from '../components/EventCard';
import './Home.css';

function Home({ events }) {

  return (
    <div className="home">

      <h1>Welcome to Event Management System</h1>

      <p>Explore and register for exciting events!</p>

      <h2>Upcoming Events</h2>

      <div className="event-list">

        {events.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}

      </div>

    </div>
  );
}

export default Home;
