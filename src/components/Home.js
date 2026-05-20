import React from 'react';

function Home({ students }) {
  // Total students in the school is 622
  const totalSchoolStudents = 622;
  
  return (
    <div style={{ 
      backgroundImage: 'url(/images/group.jpg)',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundAttachment: 'fixed',
      minHeight: '100vh',
      margin: '-2rem -2rem 0 -2rem',
      padding: '2rem',
      borderRadius: '0',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <div style={{ maxWidth: '550px', width: '100%', margin: '0 auto' }}>
        {/* Ultra Compact Main Card */}
        <div className="card" style={{ 
          background: 'rgba(255, 255, 255, 0.88)', 
          backdropFilter: 'blur(4px)',
          padding: '0.8rem',
          marginBottom: '0.5rem',
          borderRadius: '12px'
        }}>
          
          {/* Logo and Title - Smaller */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.6rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <img 
              src="/images/g_logo.png" 
              alt="Group Logo" 
              style={{ 
                width: '35px', 
                height: '35px', 
                borderRadius: '50%', 
                border: '2px solid #ffa559', 
                objectFit: 'cover'
              }} 
              onError={(e) => e.target.style.display = 'none'} 
            />
            <h1 style={{ 
              marginBottom: 0, 
              fontSize: '1.1rem', 
              fontWeight: 'bold',
              color: '#8b5a2b'
            }}>True Friends Forever</h1>
          </div>
          
          {/* Mission Section - Smaller */}
          <div className="info-box" style={{ 
            marginBottom: '0.6rem', 
            padding: '0.6rem',
            background: 'linear-gradient(135deg, rgba(255,249,240,0.95) 0%, rgba(255,240,224,0.95) 100%)'
          }}>
            <h3 style={{ color: '#8b5a2b', fontSize: '0.8rem', marginBottom: '0.3rem', textAlign: 'center' }}>🎯 Our Mission</h3>
            <p style={{ fontSize: '0.7rem', marginTop: '0', textAlign: 'center', lineHeight: '1.3' }}>
              To empower students through quality education, fostering innovation, integrity, 
              and excellence in software development and technology, preparing future leaders 
              who will transform Rwanda and the world.
            </p>
          </div>
          
          {/* School Info - Smaller */}
          <div className="info-box" style={{ marginBottom: '0.6rem', padding: '0.6rem', textAlign: 'center' }}>
            <i className="fas fa-school" style={{ fontSize: '1rem', color: '#ffa559', marginBottom: '0.2rem' }}></i>
            <h3 style={{ fontSize: '0.85rem', margin: '0.2rem 0', fontWeight: 'bold' }}>LYCEE SAINT ALEXANDRE SAULI DE MUHURA</h3>
            <p style={{ fontSize: '0.65rem', margin: '0.1rem 0' }}>Excellence in Education  Since 1992 • Discipline • Innovation</p>
            <p style={{ fontSize: '0.65rem', margin: '0.1rem 0' }}>
              <i className="fas fa-map-marker-alt" style={{ color: '#ffa559' }}></i> GATSIBO District, Eastern Province, Rwanda
            </p>
          </div>
          
          {/* Community Stats - Smaller Grid */}
          <div className="info-box" style={{ marginBottom: '0', padding: '0.6rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', marginBottom: '0.4rem' }}>
              <i className="fas fa-users" style={{ fontSize: '0.9rem', color: '#ffa559' }}></i>
              <h3 style={{ fontSize: '0.8rem', margin: '0' }}>Our Community</h3>
            </div>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(2, 1fr)', 
              gap: '0.3rem',
              textAlign: 'center'
            }}>
              <div>
                <span style={{ fontWeight: 'bold', fontSize: '0.65rem' }}>🎓 Students:</span>
                <p style={{ fontSize: '0.9rem', fontWeight: 'bold', color: '#8b5a2b', margin: '0.1rem 0' }}>{totalSchoolStudents}</p>
              </div>
              <div>
                <span style={{ fontWeight: 'bold', fontSize: '0.65rem' }}>👨‍🏫 Teachers:</span>
                <p style={{ fontSize: '0.85rem', fontWeight: 'bold', margin: '0.1rem 0' }}>45+</p>
              </div>
              <div>
                <span style={{ fontWeight: 'bold', fontSize: '0.65rem' }}>📚 Programs:</span>
                <p style={{ fontSize: '0.85rem', fontWeight: 'bold', margin: '0.1rem 0' }}>5 Trades</p>
              </div>
              <div>
                <span style={{ fontWeight: 'bold', fontSize: '0.65rem' }}>🏫 Classes:</span>
                <p style={{ fontSize: '0.85rem', fontWeight: 'bold', color: '#8b5a2b', margin: '0.1rem 0' }}>15 Classes</p>
              </div>
            </div>
          </div>
        </div>
        
       
      </div>
    </div>
  );
}

export default Home;