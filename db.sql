CREATE DATABASE calculator_db;

USE calculator_db;

CREATE TABLE calculations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    number1 DOUBLE NOT NULL,
    number2 DOUBLE NOT NULL,
    operation VARCHAR(10) NOT NULL,
    result DOUBLE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);