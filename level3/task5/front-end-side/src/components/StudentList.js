// src/components/StudentList.js
import React from 'react';
import "./StudentList.css";

const StudentList = ({ students }) => {
  return (
    <div className='student-list'>
      <h2>Student List</h2>
      <ul className='student-list-items'>
        {students.length === 0 ? (
          <p className="empty">No students added yet.</p>
        ) : (
          students.map((student, index) => (
            <li key={index} className="student-card">
              <p><span className="label">Name:</span> {student.name}</p>
              <p><span className="label">Phone:</span> {student.phoneNumber}</p>
              <p><span className="label">Email:</span> <span className="email">{student.email}</span></p>
            </li>
          ))
        )}
      </ul>
    </div>
  );
};

export default StudentList;
