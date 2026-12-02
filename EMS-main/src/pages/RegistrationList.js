import React, { useEffect, useState } from 'react';
import API from '../api';
import './RegistrationList.css';

function RegistrationList() {
  const [registrations, setRegistrations] = useState([]);

  useEffect(() => {
    const loadRegistrations = async () => {
      try {
        const response = await API.get('/registrations');
        setRegistrations(response.data);
      } catch (error) {
        console.error('Error loading registrations:', error);
        alert('Unable to load registrations');
      }
    };

    loadRegistrations();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      const response = await API.put(
        `/registrations/${id}/status`,
        { status }
      );

      setRegistrations(registrations.map((student) =>
        student._id === id
          ? { ...student, status: response.data.status }
          : student
      ));

      alert(`Registration ${status}!`);
    } catch (error) {
      console.error('Status update failed:', error);
      alert(error.response?.data?.message || 'Unable to update status');
    }
  };

  return (
    <div className="registration-list">
      <h1>Student Registration List</h1>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Year</th>
            <th>Event</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {registrations.map((student) => (
            <tr key={student._id}>
              <td>{student._id}</td>
              <td>{student.name || student.studentName || 'N/A'}</td>
              <td>{student.email || 'N/A'}</td>
              <td>{student.department || 'N/A'}</td>
              <td>{student.year || 'N/A'}</td>
              <td>{student.event?.title || 'N/A'}</td>

              <td className={(student.status || 'Pending').toLowerCase()}>
                {student.status || 'Pending'}
              </td>

              <td>
                <button
                  onClick={() => updateStatus(student._id, 'Approved')}
                  disabled={
                    student.status === 'Approved' ||
                    student.status === 'Rejected'
                  }
                >
                  Approve
                </button>

                <button
                  onClick={() => updateStatus(student._id, 'Rejected')}
                  disabled={
                    student.status === 'Rejected' ||
                    student.status === 'Approved'
                  }
                >
                  Reject
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default RegistrationList;
