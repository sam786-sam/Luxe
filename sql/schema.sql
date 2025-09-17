CREATE DATABASE IF NOT EXISTS ecommerce;
USE ecommerce;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  google_id VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255),
  email VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);


CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  image VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);


CREATE TABLE IF NOT EXISTS orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  product_id INT NOT NULL,
  status ENUM('pending', 'completed', 'cancelled') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

CREATE INDEX idx_user_email ON users(email);
CREATE INDEX idx_product_name ON products(name);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_user ON orders(user_id);
CREATE INDEX idx_orders_product ON orders(product_id);

-
INSERT IGNORE INTO products (name, description, price, image) VALUES
('Stylish T-Shirt', 'High-quality cotton t-shirt.', 19.99, 'tshirt.webp'),
('Wireless Headphones', 'Noise cancelling headphones.', 99.99, 'headphones.webp'),
('Eco Bottle', 'Reusable eco-friendly water bottle.', 14.99, 'bottle.webp'),
('Smart Watch', 'Track your health and notifications.', 129.99, 'smartwatch.webp'),
('Running Shoes', 'Comfortable and durable.', 79.99, 'shoes.webp'),
('Backpack', 'Spacious and waterproof.', 49.99, 'backpack.webp'),
('Sunglasses', 'UV protection and stylish.', 24.99, 'sunglasses.webp'),
('Bluetooth Speaker', 'Portable speaker with deep bass.', 39.99, 'speaker.webp'),
('Leather Wallet', 'Premium leather craftsmanship.', 29.99, 'wallet.webp'),
('Desk Lamp', 'Adjustable LED lamp.', 19.99, 'lamp.webp'),
('Gaming Mouse', 'Ergonomic design with RGB.', 59.99, 'mouse.webp'),
('Coffee Mug', 'Ceramic mug with cool print.', 12.99, 'mug.webp'),
('Notebook', 'Hardcover lined notebook.', 9.99, 'notebook.webp'),
('Wireless Charger', 'Fast charging pad.', 29.99, 'charger.webp'),
('Yoga Mat', 'Non-slip and cushioned.', 39.99, 'yogamat.webp'),
('Bluetooth Earbuds', 'True wireless with mic.', 69.99, 'earbuds.webp'),
('Action Camera', '4K waterproof camera.', 149.99, 'camera.webp'),
('Winter Jacket', 'Warm and stylish.', 99.99, 'jacket.webp'),
('Desk Organizer', 'Keep your desk tidy.', 15.99, 'organizer.webp'),
('Fitness Tracker', 'Monitor activity and sleep.', 49.99, 'fitnesstracker.webp');