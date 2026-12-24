CREATE DATABASE IF NOT EXISTS `fifaSelection`;
USE `fifaSelection`;

CREATE TABLE IF NOT EXISTS `users` (
  `id` CHAR(36) NOT NULL PRIMARY KEY,
  `fullName` VARCHAR(120) NOT NULL,
  `email` VARCHAR(180) NOT NULL UNIQUE,
  `password` VARCHAR(255) NOT NULL,
  `role` ENUM('admin') NOT NULL DEFAULT 'admin',
  `clubOrOrganization` VARCHAR(150) NULL,
  `country` VARCHAR(100) NULL,
  `surnameFirstNameDobKey` VARCHAR(255) NULL,
  `surname` VARCHAR(100) NULL,
  `firstName` VARCHAR(100) NULL,
  `dateOfBirth` DATE NULL,
  `countryOfBirth` VARCHAR(100) NULL,
  `sex` VARCHAR(20) NULL,
  `height` DECIMAL(4, 2) NULL,
  `isActive` TINYINT(1) NOT NULL DEFAULT 1,
  `createdAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Default Admin account (email: admin@gmail.com, password: admin)
INSERT IGNORE INTO `users` (
  `id`,
  `fullName`,
  `email`,
  `password`,
  `role`,
  `surnameFirstNameDobKey`,
  `surname`,
  `firstName`,
  `dateOfBirth`,
  `countryOfBirth`,
  `sex`,
  `height`,
  `isActive`
)
VALUES (
  UUID(),
  'Admin',
  'admin@gmail.com',
  '$2b$10$OW89KovquLPNlHRJs6v.LOLJsGZrw8XMPfkQTgf49yccQagis0Udu',
  'admin',
  'BORA Yesilkaynak 02/07/1968',
  'BORA',
  'Yesilkaynak',
  '1968-07-02',
  'Venezuela',
  'M',
  1.75,
  1
);

CREATE TABLE IF NOT EXISTS `players` (
  `id` CHAR(36) NOT NULL PRIMARY KEY,
  `surnameFirstNameDobKey` VARCHAR(255) NOT NULL,
  `surname` VARCHAR(100) NOT NULL,
  `firstName` VARCHAR(100) NOT NULL,
  `dateOfBirth` DATE NULL,
  `countryOfBirth` VARCHAR(100) NULL,
  `sex` VARCHAR(20) NULL,
  `height` DECIMAL(4, 2) NULL,
  `emailAddress` VARCHAR(180) NULL,
  `telephone` VARCHAR(50) NULL,
  `postalAddress` VARCHAR(255) NULL,
  `creationUpdateDate` DATE NULL,
  `idNo` VARCHAR(40) NOT NULL UNIQUE,
  `createdAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
