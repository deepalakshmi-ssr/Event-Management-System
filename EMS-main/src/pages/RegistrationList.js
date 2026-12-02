
import React, { useEffect } from 'react';
import './RegistrationList.css';

function RegistrationList({ registrations, setRegistrations }) {

  useEffect(() => {
    localStorage.setItem(
      'registrations',
      JSON.stringify(registrations)
    );
  }, [registrations]);

  const updateStatus = (id, status) => {

    const updatedRegistrations = registrations.map((student) =>
      student.id === id
        ? { ...student, status: status }
        : student
    );

    setRegistrations(updatedRegistrations);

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

            <tr key={student.id}>

              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.department}</td>
              <td>{student.year}</td>
              <td>{student.event}</td>

              <td className={student.status.toLowerCase()}>
                {student.status}
              </td>

              <td>

                <button
                  onClick={() => updateStatus(student.id, 'Approved')}
                  disabled={student.status === 'Approved' || student.status === 'Rejected'}
                >
                  Approve
                </button>

                <button
                  onClick={() => updateStatus(student.id, 'Rejected')}
                  disabled={student.status === 'Rejected' || student.status === 'Approved'}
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
