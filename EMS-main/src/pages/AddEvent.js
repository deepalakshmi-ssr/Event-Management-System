import React, { useState } from 'react';
import API from '../api';
import './AddEvent.css';

function AddEvent({ events, setEvents }) {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [venue, setVenue] = useState('');
  const [description, setDescription] = useState('');
  const [editId, setEditId] = useState(null);

  const clearForm = () => {
    setTitle('');
    setDate('');
    setVenue('');
    setDescription('');
    setEditId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !date || !venue) {
      alert('Please fill all required fields');
      return;
    }

    const eventData = {
      title,
      date,
      venue,
      description
    };

    try {
      if (editId === null) {
        const response = await API.post('/events', eventData);

        setEvents([...events, {
          ...response.data,
          id: response.data._id
        }]);

        alert('Event added successfully!');
      } else {
        const response = await API.put(`/events/${editId}`, eventData);

        setEvents(events.map((event) =>
          event.id === editId
            ? { ...response.data, id: response.data._id }
            : event
        ));

        alert('Event updated successfully!');
      }

      clearForm();
    } catch (error) {
      console.error('Event operation failed:', error);
      alert(error.response?.data?.message || 'Unable to save event');
    }
  };

  const handleEdit = (event) => {
    setTitle(event.title);
    setDate(event.date);
    setVenue(event.venue);
    setDescription(event.description || '');
    setEditId(event.id);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      try {
        await API.delete(`/events/${id}`);

        setEvents(events.filter((event) => event.id !== id));

        alert('Event deleted successfully!');
      } catch (error) {
        console.error('Event deletion failed:', error);
        alert(error.response?.data?.message || 'Unable to delete event');
      }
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
