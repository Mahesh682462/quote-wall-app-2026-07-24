CREATE DATABASE IF NOT EXISTS quote_wall_db;
USE quote_wall_db;

CREATE TABLE IF NOT EXISTS quotes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    text VARCHAR(500) NOT NULL,
    author VARCHAR(100) DEFAULT 'Anonymous',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert some initial data
INSERT INTO quotes (text, author) VALUES
('The only way to do great work is to love what you do.', 'Steve Jobs'),
('Believe you can and you''re halfway there.', 'Theodore Roosevelt'),
('The future belongs to those who believe in the beauty of their dreams.', 'Eleanor Roosevelt');
