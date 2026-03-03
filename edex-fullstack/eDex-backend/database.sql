CREATE DATABASE IF NOT EXISTS edex_db;
USE edex_db;

-- Users table for both Admins and regular Users
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'user') NOT NULL DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Courses table
CREATE TABLE IF NOT EXISTS courses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    image VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Cart table
CREATE TABLE IF NOT EXISTS cart (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    course_id INT NOT NULL,
    quantity INT DEFAULT 1,
    added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
);

-- Note: In production, passwords should be hashed using bcrypt.
-- These are example entries.
-- admin@edex.com / admin123
INSERT IGNORE INTO users (name, email, password, role) VALUES ('Admin User', 'admin@edex.com', '$2b$10$1dSnIDvaG3uaiFHwh7deDe7lrD.GTKH/GFOVVt.iA/nI/nMys2vYGK', 'admin');
-- user@edex.com / user123
INSERT IGNORE INTO users (name, email, password, role) VALUES ('Regular User', 'user@edex.com', '$2b$10$CzRSZtDB84h397jKqAKA5uSlEBYD4fzxP0wYYNX2K4TqrQ6AH3r4MS', 'user');

-- Insert some sample courses
INSERT IGNORE INTO courses (title, description, price, image) VALUES 
('Fullstack Web Development', 'Learn MERN stack from scratch.', 49.99, '/course1.png'),
('UI/UX Design Masterclass', 'Master Figma and Adobe XD.', 39.99, '/course2.png'),
('Data Science with Python', 'Analyze data using Pandas and NumPy.', 59.99, '/course3.png');
