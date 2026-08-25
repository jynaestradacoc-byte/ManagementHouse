CREATE DATABASE house_listing;

USE house_listing;

CREATE TABLE tblpropertytypes (
    type_id INT AUTO_INCREMENT PRIMARY KEY,
    type_name VARCHAR(100) NOT NULL
);

INSERT INTO tblpropertytypes (type_name) VALUES
('Single-Family House'),
('Townhouse'),
('Duplex'),
('Condominium'),
('Apartment'),
('Bungalow'),
('Villa'),
('Ranch House'),
('Detached House');

CREATE TABLE tblproperties (
    property_id INT AUTO_INCREMENT PRIMARY KEY,
    property_name VARCHAR(150) NOT NULL,
    property_location VARCHAR(255) NOT NULL,
    property_type_id INT NOT NULL,
    bedrooms INT NOT NULL,
    bathrooms INT NOT NULL,
    floor_area DECIMAL(10,2) NOT NULL,
    lot_area DECIMAL(10,2) NOT NULL,
    price DECIMAL(15,2) NOT NULL,
    property_status VARCHAR(50) NOT NULL,
    FOREIGN KEY (property_type_id) REFERENCES tblpropertytypes(type_id)
);
