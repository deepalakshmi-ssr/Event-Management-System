import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import API from './api';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import AddEvent from './pages/AddEvent';
import StudentRegistration from './pages/StudentRegistration';
import RegistrationList from './pages/RegistrationList';
import './App.css';

function App() {
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const eventResponse = await API.get('/events');

        const formattedEvents = eventResponse.data.map((event) => ({
          ...event,
          id: event._id
        }));

        setEvents(formattedEvents);
      } catch (error) {
        console.error('Error loading events:', error);
        alert('Unable to load events. Please check the backend.');
      }

      try {
        const registrationResponse = await API.get('/registrations');

        const formattedRegistrations = registrationResponse.data.map((student) => ({
          ...student,
          id: student._id,
          name: student.name || student.studentName || '',
          department: student.department || 'N/A',
          year: student.year || 'N/A',
          event: student.event?.title || 'Unknown Event'
        }));

        setRegistrations(formattedRegistrations);
      } catch (error) {
        console.error('Error loading registrations:', error);
      }
    };

    loadData();
  }, []);

  return (
    <BrowserRouter>
      <Navbar
        isAdminLoggedIn={isAdminLoggedIn}
        setIsAdminLoggedIn={setIsAdminLoggedIn}
      />

      <Routes>
        <Route
          path="/"
          element={<Home events={events} />}
        />

        <Route
          path="/admin-login"
          element={
            <AdminLogin
              setIsAdminLoggedIn={setIsAdminLoggedIn}
            />
          }
        />

        <Route
          path="/admin-dashboard"
          element={
            <AdminDashboard
              setIsAdminLoggedIn={setIsAdminLoggedIn}
            />
          }
        />

        <Route
          path="/add-event"
          element={
            <AddEvent
              events={events}
              setEvents={setEvents}
            />
          }
        />

        <Route
          path="/student-registration/:id"
          element={<StudentRegistration />}
        />

        <Route
          path="/registration-list"
          element={
            <RegistrationList
              registrations={registrations}
              setRegistrations={setRegistrations}
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
