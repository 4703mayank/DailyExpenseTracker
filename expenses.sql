CREATE DATABASE expense_tracker;
USE expense_tracker;

CREATE TABLE expenses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    date DATE NOT NULL,
    category VARCHAR(50) NOT NULL,
    amount DOUBLE NOT NULL,
    description VARCHAR(255)
);

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL
);

ALTER TABLE expenses ADD COLUMN user_id INT;
ALTER TABLE expenses ADD FOREIGN KEY (user_id) REFERENCES users(id);

SELECT * FROM expenses;
DROP table books;

SHOW TABLES;