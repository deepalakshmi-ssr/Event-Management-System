
import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import './StudentRegistration.css';

function StudentRegistration() {

  const { id } = useParams();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [department, setDepartment] = useState('');
  const [year, setYear] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (name === '' || email === '' || department === '' || year === '') {
      alert('Please fill all the fields');
    }
    else {
      alert('Registration Successful!');

      setName('');
      setEmail('');
      setDepartment('');
      setYear('');
    }
  };

  return (
    <div className="registration-container">

      <form className="registration-form" onSubmit={handleSubmit}>

        <h2>Student Registration</h2>

        <p>Event ID: {id}</p>

        <input
          type="text"
          placeholder="Enter Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter Department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        />

        <select
          value={year}
          onChange={(e) => setYear(e.target.value)}
        >
          <option value="">Select Year</option>
          <option value="I Year">I Year</option>
          <option value="II Year">II Year</option>
          <option value="III Year">III Year</option>
          <option value="IV Year">IV Year</option>
        </select>

        <button type="submit">Register</button>

      </form>

    </div>
  );
}

export default StudentRegistration;
