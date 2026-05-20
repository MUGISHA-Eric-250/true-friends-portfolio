const fs = require('fs');
const path = require('path');

// Create images directory if not exists
const imagesDir = path.join(__dirname, 'public', 'images');
if (!fs.existsSync(imagesDir)) {
  fs.mkdirSync(imagesDir, { recursive: true });
}

// Create a simple SVG placeholder
const createSvgImage = (name, bgColor, text) => {
  const svg = `<svg width="200" height="200" xmlns="http://www.w3.org/2000/svg">
    <rect width="200" height="200" fill="${bgColor}"/>
    <text x="100" y="110" font-size="20" text-anchor="middle" fill="white" font-family="Arial">${text}</text>
    <text x="100" y="140" font-size="14" text-anchor="middle" fill="white" font-family="Arial">${name}</text>
  </svg>`;
  
  fs.writeFileSync(path.join(imagesDir, `${name}.svg`), svg);
  console.log(`Created ${name}.svg`);
};

// Create image files
createSvgImage('logo', '#8b5a2b', '🏫');
createSvgImage('eric', '#ffa559', '📘');
createSvgImage('frank', '#ffa559', '💻');
createSvgImage('love', '#ffa559', '❤️');
createSvgImage('mebra', '#ffa559', '📊');
createSvgImage('epa', '#ffa559', '🌐');
createSvgImage('default-avatar', '#8b5a2b', '👤');

console.log('All images created successfully!');