-- Portfolio Database Schema
-- Run this in phpMyAdmin or MySQL Workbench to set up the database
-- Database: portfolio_db

-- Create database
CREATE DATABASE IF NOT EXISTS portfolio_db;
USE portfolio_db;

-- ========================================
-- Projects Table
-- ========================================
CREATE TABLE IF NOT EXISTS projects (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  description TEXT,
  category VARCHAR(100),
  techTags JSON,
  thumbnail VARCHAR(500),
  liveUrl VARCHAR(500),
  githubUrl VARCHAR(500),
  featured BOOLEAN DEFAULT false,
  createdAt DATETIME DEFAULT NOW(),
  INDEX idx_category (category),
  INDEX idx_featured (featured),
  INDEX idx_slug (slug)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ========================================
-- Skills Table
-- ========================================
CREATE TABLE IF NOT EXISTS skills (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  logo VARCHAR(500),
  category VARCHAR(100) NOT NULL,
  percentage INT DEFAULT 0,
  displayOrder INT DEFAULT 0,
  INDEX idx_category (category),
  INDEX idx_display_order (displayOrder)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ========================================
-- Experience Table
-- ========================================
CREATE TABLE IF NOT EXISTS experience (
  id INT AUTO_INCREMENT PRIMARY KEY,
  company VARCHAR(255) NOT NULL,
  logo VARCHAR(500),
  role VARCHAR(255) NOT NULL,
  type VARCHAR(100),
  startDate VARCHAR(100),
  endDate VARCHAR(100),
  location VARCHAR(255),
  bullets JSON,
  techTags JSON,
  displayOrder INT DEFAULT 0,
  INDEX idx_display_order (displayOrder)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ========================================
-- Education Table
-- ========================================
CREATE TABLE IF NOT EXISTS education (
  id INT AUTO_INCREMENT PRIMARY KEY,
  institution VARCHAR(255) NOT NULL,
  logo VARCHAR(500),
  degree VARCHAR(255) NOT NULL,
  field VARCHAR(255),
  startYear VARCHAR(10),
  endYear VARCHAR(10),
  grade VARCHAR(50),
  location VARCHAR(255),
  subjects JSON,
  displayOrder INT DEFAULT 0,
  INDEX idx_display_order (displayOrder)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ========================================
-- Certifications Table
-- ========================================
CREATE TABLE IF NOT EXISTS certifications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  organization VARCHAR(255) NOT NULL,
  logo VARCHAR(500),
  issueDate VARCHAR(100),
  expiryDate VARCHAR(100),
  credentialId VARCHAR(255),
  verifyUrl VARCHAR(500),
  tier VARCHAR(20) DEFAULT 'silver',
  displayOrder INT DEFAULT 0,
  INDEX idx_display_order (displayOrder),
  INDEX idx_tier (tier)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ========================================
-- Testimonials Table
-- ========================================
CREATE TABLE IF NOT EXISTS testimonials (
  id INT AUTO_INCREMENT PRIMARY KEY,
  clientName VARCHAR(255) NOT NULL,
  clientRole VARCHAR(255),
  clientCompany VARCHAR(255),
  avatar VARCHAR(500),
  rating INT DEFAULT 5,
  quote TEXT NOT NULL,
  displayOrder INT DEFAULT 0,
  INDEX idx_display_order (displayOrder),
  INDEX idx_rating (rating)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ========================================
-- About Table
-- ========================================
CREATE TABLE IF NOT EXISTS about (
  id INT AUTO_INCREMENT PRIMARY KEY,
  bio TEXT,
  photo VARCHAR(500),
  city VARCHAR(255),
  hobbies VARCHAR(500),
  tagline VARCHAR(500)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ========================================
-- Leads Table
-- ========================================
CREATE TABLE IF NOT EXISTS leads (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(255),
  service VARCHAR(255),
  budget VARCHAR(255),
  message TEXT NOT NULL,
  source VARCHAR(255) DEFAULT 'website',
  status VARCHAR(50) DEFAULT 'new',
  createdAt DATETIME DEFAULT NOW(),
  INDEX idx_status (status),
  INDEX idx_created_at (createdAt),
  INDEX idx_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ========================================
-- Admin Table
-- ========================================
CREATE TABLE IF NOT EXISTS admin (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  passwordHash VARCHAR(500) NOT NULL,
  createdAt DATETIME DEFAULT NOW(),
  INDEX idx_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ========================================
-- Sample Data (Optional - Remove in production)
-- ========================================

-- Insert sample about data
INSERT INTO about (bio, photo, city, hobbies, tagline) VALUES (
  'Full Stack Developer with expertise in building scalable web applications. Passionate about clean code and modern technologies.',
  '/images/profile.jpg',
  'Mumbai',
  'Coding, Coffee, Gaming, Photography',
  'Turning Ideas into Reality with Code'
);

-- Insert sample skills
INSERT INTO skills (name, logo, category, percentage, displayOrder) VALUES
('React', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg', 'Frontend', 95, 1),
('TypeScript', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg', 'Frontend', 90, 2),
('Node.js', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg', 'Backend', 90, 3),
('Express.js', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg', 'Backend', 88, 4),
('MySQL', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg', 'Database', 85, 5),
('Tailwind CSS', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg', 'Frontend', 92, 6);

-- Insert sample project
INSERT INTO projects (title, slug, description, category, techTags, thumbnail, liveUrl, githubUrl, featured) VALUES (
  'E-Commerce Platform',
  'ecommerce-platform',
  'A full-featured e-commerce platform with payment integration, order management, and admin dashboard.',
  'Web App',
  '["React", "Node.js", "MySQL", "Stripe"]',
  '/images/projects/ecommerce.jpg',
  'https://demo-ecommerce.com',
  'https://github.com/yourusername/ecommerce',
  true
);

-- Note: Run the backend API endpoint POST /api/auth/register to create your admin account
-- Example: POST http://localhost:5000/api/auth/register
-- Body: { "email": "admin@example.com", "password": "your-secure-password" }
