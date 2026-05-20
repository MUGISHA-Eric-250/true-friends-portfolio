import React from 'react';

function AboutSchool() {
  return (
    <div className="card">
      <h2 className="section-title">About Our School</h2>
      <div className="grid-2">
        <div className="info-box">
          <h3><i className="fas fa-map-marker-alt"></i> Location</h3>
          <p>LYCEE SAINT ALEXANDRE SAULI DE MUHURA<br/>RWANDA, EASTERN Province, GATSIBO District<br/>MUHURA Sector, TABA Cell, KANYINYA Village</p>
        </div>
        <div className="info-box">
          <h3><i className="fas fa-graduation-cap"></i> Programs Offered</h3>
          <ul style={{ marginLeft: '1.5rem' }}>
            <li>💻 SOFTWARE DEVELOPMENT (L3-L5)</li>
            <li>🌐 NETWORKING AND INTERNET TECHNOLOGY (L3-L5)</li>
            <li>🖥️ COMPUTER SYSTEM ARCHITECTURE (L3-L5)</li>
            <li>👗 FASHION AND DESIGN (L3-L5)</li>
            <li>📊 ACCOUNTING PROFESSIONALS (S4-S6)</li>
          </ul>
        </div>
      </div>
      <div className="info-box" style={{ marginTop: '1rem' }}>
        <h3>📅 Weekly Activities</h3>
        <div className="grid-2">
          <div>
            <p><strong>Monday:</strong> Lessons + PARADE at MUHURA playground</p>
            <p><strong>Tuesday:</strong> Lessons + DEBATE competition</p>
            <p><strong>Wednesday:</strong> Lessons + MESSES (Community service)</p>
            <p><strong>Thursday:</strong> Lessons + SPORT (Running at TABA Cell)</p>
          </div>
          <div>
            <p><strong>Friday:</strong> Lessons + NI MUZIMA (Wellness program)</p>
            <p><strong>Saturday:</strong> Sports → TRAVO → Hygiene → Movies → Rest</p>
            <p><strong>Sunday:</strong> Revision/Prep + Catholic Prayer</p>
          </div>
        </div>
      </div>
      <div className="info-box" style={{ marginTop: '1rem' }}>
        <h3>⛪ Our Values</h3>
        <p>Catholic School - Faith, Discipline, Excellence, and Service to Community</p>
        <p>📞 Contact: +250 788 888 888 | ✉️ lyceemuhura@gmail.com</p>
      </div>
    </div>
  );
}

export default AboutSchool;