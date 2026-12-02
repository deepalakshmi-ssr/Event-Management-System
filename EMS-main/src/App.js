
import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';

import Home from './pages/Home';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import AddEvent from './pages/AddEvent';
import StudentRegistration from './pages/StudentRegistration';
import RegistrationList from './pages/RegistrationList';

import './App.css';

function App() {

  // Admin Login Status
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);


  // Events Data
  const [events, setEvents] = useState([
    {
      id: 1,
      title: 'Technical Symposium',
      date: '2026-12-15',
      venue: 'College Auditorium',
      description: 'Technical events and coding competitions.'
    },
    {
      id: 2,
      title: 'Cultural Fest',
      date: '2026-12-20',
      venue: 'Open Ground',
      description: 'Music, dance and cultural activities.'
    },
    {
      id: 3,
      title: 'Workshop',
      date: '2026-12-25',
      venue: 'Seminar Hall',
      description: 'Learn new technologies and skills.'
    }
  ]);


  // Student Registration Data with Local Storage
  const [registrations, setRegistrations] = useState(() => {

    const savedRegistrations = localStorage.getItem('registrations');

    if (savedRegistrations) {
      return JSON.parse(savedRegistrations);
    }

    return [
      {
        id: 1,
        name: 'Arun Kumar',
        email: 'arun@gmail.com',
        department: 'CSE',
        year: 'II Year',
        event: 'Technical Symposium',
        status: 'Pending'
      },
      {
        id: 2,
        name: 'Priya',
        email: 'priya@gmail.com',
        department: 'IT',
        year: 'III Year',
        event: 'Cultural Fest',
        status: 'Pending'
      }
    ];

  });


  return (
    <BrowserRouter>

      <Navbar
        isAdminLoggedIn={isAdminLoggedIn}
        setIsAdminLoggedIn={setIsAdminLoggedIn}
      />

      <Routes>

        {/* Home Page */}
        <Route
          path="/"
          element={<Home events={events} />}
        />


        {/* Admin Login */}
        <Route
          path="/admin-login"
          element={
            <AdminLogin
              setIsAdminLoggedIn={setIsAdminLoggedIn}
            />
          }
        />


        {/* Admin Dashboard */}
        <Route
          path="/admin-dashboard"
          element={
            <AdminDashboard
              setIsAdminLoggedIn={setIsAdminLoggedIn}
            />
          }
        />


        {/* Add, Edit and Delete Events */}
        <Route
          path="/add-event"
          element={
            <AddEvent
              events={events}
              setEvents={setEvents}
            />
          }
        />


        {/* Student Registration */}
        <Route
          path="/student-registration/:id"
          element={<StudentRegistration />}
        />


        {/* Registration List */}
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
