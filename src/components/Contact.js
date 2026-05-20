import React from 'react';

function Contact({ students }) {
  return (
    <div className="card">
      <h2 className="section-title">Contact Information</h2>
      <div className="grid-2">
        {students.slice(0, 8).map(student => (
          <div className="info-box" key={student.id}>
            <h4>{student.name}</h4>
            <p><i className="fas fa-envelope"></i> {student.email}</p>
            <p><i className="fas fa-phone"></i> {student.phone}</p>
            <p><i className="fas fa-graduation-cap"></i> {student.class}</p>
          </div>
        ))}
      </div>
      <div className="info-box" style={{ marginTop: '1rem' }}>
        <h3>🏫 School Contact</h3>
        <p><strong>LYCEE SAINT ALEXANDRE SAULI DE MUHURA</strong></p>
        <p>📍 RWANDA, Eastern Province, GATSIBO District, MUHURA Sector</p>
        <p>📞 Phone: +250 788 888 888</p>
        <p>✉️ Email: lyceemuhura@gmail.com</p>
        <p>🌐 Website: lyceemuhura.rw</p>
      </div>
    </div>
  );
}

export default Contact;