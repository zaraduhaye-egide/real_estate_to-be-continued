-- realestate_db.sql
-- MySQL schema and sample data for the Real Estate app

CREATE DATABASE IF NOT EXISTS `realestate123_db`;
USE `realestate_db`;

CREATE TABLE IF NOT EXISTS `Users` (
  `user_id` INT AUTO_INCREMENT PRIMARY KEY,
  `username` VARCHAR(50) NOT NULL UNIQUE,
  `password` VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS `Properties` (
  `property_id` INT AUTO_INCREMENT PRIMARY KEY,
  `type` VARCHAR(50) NOT NULL,
  `price` DECIMAL(10,2) NOT NULL,
  `location` VARCHAR(255) NOT NULL,
  `status` VARCHAR(20) DEFAULT 'available'
);

CREATE TABLE IF NOT EXISTS `Clients` (
  `client_id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(100) NOT NULL,
  `phone` VARCHAR(20) NOT NULL
);

CREATE TABLE IF NOT EXISTS `Transactions` (
  `trans_id` INT AUTO_INCREMENT PRIMARY KEY,
  `client_id` INT,
  `property_id` INT,
  `date` DATE NOT NULL,
  `type` ENUM('Sale', 'Rental') NOT NULL,
  FOREIGN KEY (`client_id`) REFERENCES `Clients`(`client_id`) ON DELETE CASCADE,
  FOREIGN KEY (`property_id`) REFERENCES `Properties`(`property_id`) ON DELETE CASCADE
);

INSERT IGNORE INTO `Users` (`username`, `password`)
VALUES ('admin', 'admin123');

INSERT INTO `Properties` (`type`, `price`, `location`, `status`)
VALUES
  ('House', 250000.00, 'Gisozi, Kigali', 'available'),
  ('Apartment', 120000.00, 'Kigali City Centre', 'available'),
  ('Commercial', 450000.00, 'Remera Business District', 'available');

INSERT INTO `Clients` (`name`, `phone`)
VALUES
  ('Alice Umutoni', '+250788123456'),
  ('Ben Kamanzi', '+250788654321');

INSERT INTO `Transactions` (`client_id`, `property_id`, `date`, `type`)
VALUES
  (1, 1, '2025-11-01', 'Sale');
