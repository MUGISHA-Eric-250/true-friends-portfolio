import React from 'react';
import ImageSlider from './components/ImageSlider';

function Home({ students }) {
  // Selected images for the slider
  const sliderImages = [
    { src: '/images/group.jpg', alt: 'Group Photo' },
    { src: '/images/DSC_0637.JPG', alt: 'School Activity 1' },
    { src: '/images/DSC_0638.JPG', alt: 'School Activity 2' },
    { src: '/images/DSC_0697.JPG', alt: 'School Activity 3' },
    { src: '/images/DSC_0700.JPG', alt: 'School Activity 4' },
    { src: '/images/IMG_0810.jpg', alt: 'Student Life 1' },
    { src: '/images/IMG_0811.jpg', alt: 'Student Life 2' },
    { src: '/images/IMG_0871.jpg', alt: 'Student Life 3' },
    { src: '/images/IMG_0872.jpg', alt: 'Student Life 4' },
    { src: '/images/664188060_1595745664843449_8868276282764016930_n.jpg', alt: 'Event 1' },
    { src: '/images/664222664_1612396216678744_4399110495690555641_n.jpg', alt: 'Event 2' },
    { src: '/images/664228730_3955261851442759_2041936029935180829_n.jpg', alt: 'Event 3' }
  ];
  // Style for the background image - using the correct path
  const pageStyle = {
    position: 'relative',
    minHeight: '100vh',
    margin: '-2rem -2rem 0 -2rem',
    padding: '2rem',
    borderRadius: '0'
  };

  const backgroundStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundImage: 'url(/images/group.jpg)',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundAttachment: 'fixed',
    backgroundRepeat: 'no-repeat',
    opacity: 0.85,
    zIndex: 0
  };

  const contentStyle = {
    position: 'relative',
    zIndex: 1
  };

  return (
    <div style={pageStyle}>
      <div style={backgroundStyle}></div>
      <div style={contentStyle}>
        <div className="card" style={{ background: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(5px)', padding: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '2rem', flexWrap: 'wrap' }}>
            <img 
              src="/images/g_logo.png" 
              alt="Group Logo" 
              style={{ 
                width: '80px', 
                height: '80px', 
                borderRadius: '50%', 
                border: '4px solid #ffa559', 
                objectFit: 'cover',
                backgroundColor: '#fff',
                boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)'
              }} 
              onError={(e) => {
                e.target.style.display = 'none';
              }} 
            />
            <h1 className="section-title" style={{ marginBottom: 0, fontSize: '2.2rem', fontWeight: 'bold', color: '#2c3e50' }}>🌟 True Friends Forever</h1>
          </div>
          
          {/* Image Slider */}
          <ImageSlider images={sliderImages} />
          <div className="info-box" style={{ 
            marginBottom: '2rem', 
            padding: '2rem',
            background: 'linear-gradient(135deg, rgba(255,249,240,0.98) 0%, rgba(255,240,224,0.98) 100%)',
            borderRadius: '15px',
            boxShadow: '0 8px 25px rgba(0, 0, 0, 0.1)'
          }}>
            <h3 style={{ color: '#8b5a2b', fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '1rem' }}>🎯 Our Mission</h3>
            <p style={{ fontSize: '1.2rem', lineHeight: '1.5', marginTop: '0.5rem', color: '#34495e' }}>
              To empower students through quality education, fostering innovation, integrity, 
              and excellence in software development and technology, preparing future leaders 
              who will transform Rwanda and the world.
            </p>
          </div>
          <div className="grid-2">
            <div className="info-box" style={{ 
              padding: '2rem',
              background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(248,249,250,0.95) 100%)',
              borderRadius: '15px',
              boxShadow: '0 8px 25px rgba(0, 0, 0, 0.1)',
              textAlign: 'center'
            }}>
              <i className="fas fa-school" style={{ fontSize: '2.5rem', color: '#ffa559', marginBottom: '1rem' }}></i>
              <h3 style={{ fontSize: '1.5rem', color: '#2c3e50', marginBottom: '1rem' }}>LYCEE SAINT ALEXANDRE SAULI DE MUHURA</h3>
              <p style={{ fontSize: '1.1rem', color: '#34495e', fontWeight: '500' }}>Excellence in Education • Discipline • Innovation</p>
              <p style={{ marginTop: '1rem', fontSize: '1rem', color: '#7f8c8d' }}>📍 Located in Rwanda, Eastern Province, GATSIBO District</p>
            </div>
            <div className="info-box" style={{ 
              padding: '2rem',
              background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(248,249,250,0.95) 100%)',
              borderRadius: '15px',
              boxShadow: '0 8px 25px rgba(0, 0, 0, 0.1)',
              textAlign: 'center'
            }}>
              <i className="fas fa-users" style={{ fontSize: '2.5rem', color: '#ffa559', marginBottom: '1rem' }}></i>
              <h3 style={{ fontSize: '1.5rem', color: '#2c3e50', marginBottom: '1rem' }}>Our Community</h3>
              <p style={{ fontSize: '1.1rem', margin: '0.5rem 0', color: '#34495e' }}>🎓 Total Students: <span style={{ fontWeight: 'bold', color: '#e74c3c' }}>622</span></p>
              <p style={{ fontSize: '1.1rem', margin: '0.5rem 0', color: '#34495e' }}>👨‍🏫 Teachers: <span style={{ fontWeight: 'bold', color: '#3498db' }}>45+</span></p>
              <p style={{ fontSize: '1.1rem', margin: '0.5rem 0', color: '#34495e' }}>📚 Programs: <span style={{ fontWeight: 'bold', color: '#27ae60' }}>5 Trades</span></p>
              <p style={{ fontSize: '1.1rem', margin: '0.5rem 0', color: '#34495e' }}>🏫 Classes: <span style={{ fontWeight: 'bold', color: '#f39c12' }}>15 Classes</span></p>
            </div>
          </div>
        </div>
        <div className="card" style={{ 
          textAlign: 'center', 
          background: 'rgba(255, 255, 255, 0.95)', 
          backdropFilter: 'blur(5px)',
          padding: '2rem',
          borderRadius: '15px',
          boxShadow: '0 8px 25px rgba(0, 0, 0, 0.1)',
          marginTop: '2rem'
        }}>
          <h3 style={{ fontSize: '1.8rem', color: '#2c3e50', marginBottom: '1rem', fontWeight: 'bold' }}>✨ Excellence in Education Since 1992 ✨</h3>
          <p style={{ fontSize: '1.2rem', color: '#34495e', fontWeight: '500' }}>Building Tomorrow's Leaders Today</p>
        </div>
      </div>
    </div>
  );
}

export default Home;