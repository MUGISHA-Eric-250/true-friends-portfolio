import React from 'react';

const ImageSlider = ({ images }) => {
  const marqueeStyle = {
    width: '100%',
    height: '350px',
    position: 'relative',
    overflow: 'hidden',
    borderRadius: '15px',
    boxShadow: '0 8px 30px rgba(0, 0, 0, 0.3)',
    marginBottom: '2rem',
    backgroundColor: '#f0f0f0',
    border: '3px solid rgba(255, 165, 89, 0.3)'
  };

  const marqueeContainerStyle = {
    display: 'flex',
    animation: 'marquee 30s linear infinite',
    width: 'fit-content'
  };

  const imageStyle = {
    height: '350px',
    width: 'auto',
    flexShrink: 0,
    objectFit: 'cover',
    marginRight: '20px',
    borderRadius: '10px',
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)'
  };

  // Create CSS for marquee animation
  const styleSheet = document.createElement('style');
  styleSheet.textContent = `
    @keyframes marquee {
      0% {
        transform: translateX(0);
      }
      100% {
        transform: translateX(-50%);
      }
    }
    
    .marquee-container:hover {
      animation-play-state: paused;
    }
  `;
  
  if (!document.head.contains(styleSheet)) {
    document.head.appendChild(styleSheet);
  }

  if (!images || images.length === 0) {
    return (
      <div style={marqueeStyle}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#666' }}>
          No images available
        </div>
      </div>
    );
  }

  // Duplicate images array for seamless scrolling
  const duplicatedImages = [...images, ...images];

  return (
    <div style={marqueeStyle}>
      <div className="marquee-container" style={marqueeContainerStyle}>
        {duplicatedImages.map((image, index) => (
          <img
            key={`${image.src}-${index}`}
            src={image.src}
            alt={image.alt || `Image ${index + 1}`}
            style={imageStyle}
            onError={(e) => {
              console.error(`Failed to load image: ${image.src}`);
              e.target.style.display = 'none';
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default ImageSlider;
