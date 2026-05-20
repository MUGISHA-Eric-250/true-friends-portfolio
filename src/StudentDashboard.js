import React, { useState } from 'react';

function StudentDashboard({ studentInfo, allNotes }) {
  const [imageError, setImageError] = useState(false);
  
  if (!studentInfo) return <div className="card">Student information not found.</div>;
  
  const avg = Object.values(studentInfo.marks).reduce((a, b) => a + b, 0) / Object.values(studentInfo.marks).length;
  const studentNotes = allNotes.filter(n => n.studentId === studentInfo.id);
  
  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').substring(0, 2);
  };
  
  return (
    <div className="card">
      <h2 className="section-title">Student Dashboard</h2>
      <div className="info-box" style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
        {!imageError ? (
          <img 
            src={studentInfo.image} 
            alt={studentInfo.name} 
            style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover', border: '3px solid #ffa559' }}
            onError={() => setImageError(true)}
          />
        ) : (
          <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'linear-gradient(135deg, #ffa559, #8b5a2b)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '2rem', fontWeight: 'bold', border: '3px solid #ffa559' }}>
            {getInitials(studentInfo.name)}
          </div>
        )}
        <div>
          <h3>Welcome, {studentInfo.name}!</h3>
          <p>Class: {studentInfo.class} | Student ID: {studentInfo.id}</p>
        </div>
      </div>
      
      <div className="marks-container">
        <h3>📊 My Academic Performance</h3>
        <table className="data-table">
          <thead><tr><th>Subject</th><th>Marks (%)</th><th>Grade</th><th>Remark</th></tr></thead>
          <tbody>
            {Object.entries(studentInfo.marks).map(([subject, mark]) => (
              <tr key={subject}>
                <td>{subject.toUpperCase()}</td>
                <td>{mark}%</td>
                <td>{mark >= 80 ? 'A' : mark >= 65 ? 'B' : mark >= 50 ? 'C' : 'D'}</td>
                <td>{mark >= 75 ? 'Excellent' : mark >= 50 ? 'Satisfactory' : 'Needs Improvement'}</td>
              </tr>
            ))}
            <tr style={{ fontWeight: 'bold', background: '#fef7e8' }}>
              <td>Overall Average</td>
              <td>{avg.toFixed(1)}%</td>
              <td>{avg >= 80 ? 'A' : avg >= 65 ? 'B' : avg >= 50 ? 'C' : 'D'}</td>
              <td>{avg >= 75 ? 'Outstanding' : avg >= 50 ? 'Good' : 'Needs Improvement'}</td>
            </tr>
          </tbody>
        </table>
      </div>
      
      <div className="notes-container">
        <h3>📝 Teacher's Notes</h3>
        {studentNotes.length === 0 ? <div className="info-box"><p>No notes available yet.</p></div> : 
          studentNotes.map(note => (
            <div key={note.id} className="info-box">
              <p><strong>{new Date(note.date).toLocaleDateString()}</strong></p>
              <p>{note.note}</p>
              <small>By: {note.teacher}</small>
            </div>
          ))
        }
      </div>
      
      <div className="report-container">
        <h3>📄 Academic Report</h3>
        <div className="info-box">
          <p><strong>Student Name:</strong> {studentInfo.name}</p>
          <p><strong>Class:</strong> {studentInfo.class}</p>
          <p><strong>Overall Average:</strong> {avg.toFixed(1)}%</p>
          <p><strong>Attendance Rate:</strong> {studentInfo.attendance}%</p>
          <p><strong>Status:</strong> {avg >= 50 ? '✅ Promoted' : '⚠️ Needs Improvement'}</p>
          <p><strong>Recommendation:</strong> {avg >= 75 ? 'Excellent performance!' : avg >= 50 ? 'Good performance. Keep improving.' : 'Needs serious improvement.'}</p>
        </div>
      </div>
    </div>
  );
}

export default StudentDashboard;