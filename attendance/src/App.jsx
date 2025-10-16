import React, { useState, useEffect } from 'react';


const initialStudents = [
  { id: 101, name: 'Alice Johnson', isPresent: false },
  { id: 102, name: 'Bob Smith', isPresent: false },
  { id: 103, name: 'Charlie Brown', isPresent: false },
  { id: 104, name: 'Dana Scully', isPresent: false },
  { id: 105, name: 'Ethan Hunt', isPresent: false },
];

function AttendanceTracker() {
  
  const [students, setStudents] = useState(initialStudents);

  
  const [presentCount, setPresentCount] = useState(0);

  
  const handleAttendanceChange = (studentId) => {
    
    const newStudents = students.map(student =>
      
      student.id === studentId
        ? { ...student, isPresent: !student.isPresent }
        : student
    );
    
    setStudents(newStudents);
  };

  
  useEffect(() => {
    // Calculate the number of students marked 'isPresent: true'
    const count = students.filter(student => student.isPresent).length
    ;
    
    
    setPresentCount(count);

    
  }, [students]);


  return (
    <div style={{ 
        padding: '20px', 
        maxWidth: '400px', 
        margin: '50px auto', 
        border: '1px solid #ddd', 
        borderRadius: '8px', 
        boxShadow: '0 4px 8px rgba(0,0,0,0.1)' 
    }}>
      <h2 style={{ borderBottom: '2px solid #eee', paddingBottom: '10px' }}>
        Student Attendance 🧑‍🎓
      </h2>

      {/* Display the total count dynamically */}
      <p style={{ 
          fontSize: '1.4em', 
          fontWeight: 'bold', 
          color: presentCount > 0 ? '#28a745' : '#dc3545',
          marginBottom: '20px'
      }}>
        Total Present: {presentCount} / {students.length}
      </p>

      {/* List of students and checkboxes */}
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {students.map(student => (
          <li 
            key={student.id} 
            style={{ 
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '10px',
              marginBottom: '8px',
              backgroundColor: student.isPresent ? '#e9f7ef' : '#f8f9fa',
              borderRadius: '5px',
              borderLeft: student.isPresent ? '5px solid #28a745' : '5px solid #ccc'
            }}
          >
            <span style={{ fontWeight: '500' }}>
              {student.name}
            </span>
            <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={student.isPresent}
                onChange={() => handleAttendanceChange(student.id)}
                style={{ marginRight: '8px', transform: 'scale(1.2)' }}
              />
              Present
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AttendanceTracker;