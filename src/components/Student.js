import React, { useState } from 'react';

function Student({ students }) {
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [imageErrors, setImageErrors] = useState({});

  const handleImageError = (studentId) => {
    console.log(`Image failed to load for student ${studentId}`);
    setImageErrors(prev => ({ ...prev, [studentId]: true }));
  };

  return (
    <div className="card">
      <h2 className="section-title">Our Amazing Students</h2>
      <p style={{ marginBottom: '1rem', color: '#8b5a2b' }}>Click on any student card to view their full profile with photo</p>
      <div className="grid-3">
        {students.map(student => (
          <div key={student.id} className="student-card" onClick={() => setSelectedStudent(student)}>
            {/* Display Image - FIXED to show actual images */}
            <img 
              src={student.image} 
              alt={student.name} 
              className="student-avatar"
              onError={(e) => {
                console.log(`Failed to load: ${student.image}`);
                e.target.onerror = null;
                e.target.src = 'https://via.placeholder.com/100x100?text=No+Image';
              }}
              style={{ 
                width: '100px', 
                height: '100px', 
                borderRadius: '50%', 
                objectFit: 'cover',
                margin: '0 auto 1rem',
                display: 'block',
                border: '3px solid #ffa559',
                backgroundColor: '#f0f0f0'
              }}
            />
            <h3>{student.name}</h3>
            <p><i className="fas fa-graduation-cap"></i> {student.class}</p>
            <p><i className="fas fa-envelope"></i> {student.email}</p>
            <p><i className="fas fa-calendar-alt"></i> Age: {student.age}</p>
            <button className="btn-action" style={{ marginTop: '0.5rem', width: '100%' }}>View Full Details →</button>
          </div>
        ))}
      </div>
      
      {selectedStudent && (
        <div className="modal" onClick={() => setSelectedStudent(null)}>
          <div className="modal-content">
            <h3 style={{ color: '#8b5a2b', textAlign: 'center' }}>📋 Student Profile</h3>
            <img 
              src={selectedStudent.image} 
              alt={selectedStudent.name} 
              className="modal-student-image"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://via.placeholder.com/120x120?text=No+Image';
              }}
              style={{ 
                width: '120px', 
                height: '120px', 
                borderRadius: '50%', 
                objectFit: 'cover',
                margin: '0 auto 1rem',
                display: 'block',
                border: '3px solid #ffa559'
              }}
            />
            <p><strong>Full Name:</strong> {selectedStudent.name}</p>
            <p><strong>Age:</strong> {selectedStudent.age} years</p>
            <p><strong>Class:</strong> {selectedStudent.class}</p>
            <p><strong>Email:</strong> {selectedStudent.email}</p>
            <p><strong>Phone:</strong> {selectedStudent.phone}</p>
            <p><strong>District:</strong> {selectedStudent.district}</p>
            <p><strong>Village:</strong> {selectedStudent.village}</p>
            <hr />
            <p><strong>📖 About:</strong> {selectedStudent.bio}</p>
            <p><strong>🎯 Hobbies:</strong> {selectedStudent.hobbies}</p>
            <p><strong>⭐ Favorite Subject:</strong> {selectedStudent.favoriteSubject}</p>
            <p><strong>🎓 Goals:</strong> {selectedStudent.goals}</p>
            <p><strong>🏫 Education:</strong> {selectedStudent.education}</p>
            <hr />
            <p><strong>📊 Academic Performance:</strong></p>
            {Object.entries(selectedStudent.marks).map(([subject, mark]) => (
              <p key={subject} style={{ marginLeft: '1rem' }}>• {subject.toUpperCase()}: {mark}%</p>
            ))}
            <p><strong>📝 Teacher's Note:</strong> {selectedStudent.notes}</p>
            <p><strong>📅 Attendance:</strong> {selectedStudent.attendance}%</p>
            <button className="btn-submit" onClick={() => setSelectedStudent(null)} style={{ marginTop: '1rem' }}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Student;