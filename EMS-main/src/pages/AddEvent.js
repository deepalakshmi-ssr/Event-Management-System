
import React, { useState } from 'react';
import './AddEvent.css';

function AddEvent({ events, setEvents }) {

  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [venue, setVenue] = useState('');
  const [description, setDescription] = useState('');

  const [editId, setEditId] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (title === '' || date === '' || venue === '') {
      alert('Please fill all required fields');
      return;
    }

    if (editId === null) {

      const newEvent = {
        id: Date.now(),
        title,
        date,
        venue,
        description
      };

      setEvents([...events, newEvent]);

      alert('Event added successfully!');

    } else {

      const updatedEvents = events.map((event) =>
        event.id === editId
          ? { ...event, title, date, venue, description }
          : event
      );

      setEvents(updatedEvents);

      alert('Event updated successfully!');
    }

    clearForm();
  };

  const clearForm = () => {
    setTitle('');
    setDate('');
    setVenue('');
    setDescription('');
    setEditId(null);
  };

  const handleEdit = (event) => {
    setTitle(event.title);
    setDate(event.date);
    setVenue(event.venue);
    setDescription(event.description);
    setEditId(event.id);
  };

  const handleDelete = (id) => {

    if (window.confirm('Are you sure you want to delete this event?')) {

      const updatedEvents = events.filter(
        (event) => event.id !== id
      );

      setEvents(updatedEvents);

      alert('Event deleted successfully!');
    }
  };

  return (
    <div className="add-event-container">

      <form className="add-event-form" onSubmit={handleSubmit}>

        <h2>{editId === null ? 'Add New Event' : 'Edit Event'}</h2>

        <input
          type="text"
          placeholder="Event Name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <input
          type="text"
          placeholder="Event Venue"
          value={venue}
          onChange={(e) => setVenue(e.target.value)}
        />

        <textarea
          placeholder="Event Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button type="submit">
          {editId === null ? 'Add Event' : 'Update Event'}
        </button>

        {editId !== null && (
          <button type="button" onClick={clearForm}>
            Cancel Edit
          </button>
        )}

      </form>

      <div className="existing-events">

        <h2>Existing Events</h2>

        {events.map((event) => (

          <div className="existing-event-card" key={event.id}>

            <h3>{event.title}</h3>

            <p>Date: {event.date}</p>

            <p>Venue: {event.venue}</p>

            <button onClick={() => handleEdit(event)}>
              Edit
            </button>

            <button onClick={() => handleDelete(event.id)}>
              Delete
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default AddEvent;
