const fs = require('fs');
const path = require('path');

const imageNames = [
  'tshirt.jpg', 'headphones.jpg', 'bottle.jpg', 'smartwatch.webp', 'shoes.jpg',
  'backpack.jpg', 'sunglasses.jpg', 'speaker.jpg', 'wallet.jpg', 'lamp.jpg',
  'mouse.jpg', 'mug.jpg', 'notebook.jpg', 'charger.jpg', 'yogamat.jpg',
  'earbuds.jpg', 'camera.jpg', 'jacket.jpg', 'organizer.jpg', 'fitnesstracker.jpg'
];

const colors = [
  '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7',
  '#DDA0DD', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E9',
  '#F8C471', '#82E0AA', '#F1948A', '#AED6F1', '#A9DFBF',
  '#F9E79F', '#D7BDE2', '#A3E4D7', '#FADBD8', '#D5F3FE'
];

const imagesDir = path.join(__dirname, 'public', 'images');


if (!fs.existsSync(imagesDir)) {
  fs.mkdirSync(imagesDir, { recursive: true });
}

imageNames.forEach((imageName, index) => {
  const color = colors[index % colors.length];
  const productName = imageName.split('.')[0];
  
  const svgContent = `<svg width="300" height="300" viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg">
    <rect width="300" height="300" fill="${color}"/>
    <rect x="50" y="50" width="200" height="200" fill="none" stroke="#fff" stroke-width="2"/>
    <text x="150" y="160" text-anchor="middle" fill="#fff" font-family="Arial, sans-serif" font-size="16" font-weight="bold">
      ${productName.toUpperCase()}
    </text>
  </svg>`;
  
  const imagePath = path.join(imagesDir, imageName);
  fs.writeFileSync(imagePath, svgContent);
  console.log(`Created ${imageName}`);
});

console.log('All placeholder images created successfully!');