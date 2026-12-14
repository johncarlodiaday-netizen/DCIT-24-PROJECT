@@ -1,54 +1,56 @@
-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
-- MySQL dump 10.13  Distrib 8.0.46, for Win64 (x86_64)
--
-- Host: 127.0.0.1
-- Generation Time: Dec 13, 2026 at 03:53 PM
-- Server version: 10.11.19-MariaDB
-- PHP Version: 8.5.13

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";

-- Host: localhost    Database: clinicdb
-- ------------------------------------------------------
-- Server version	5.5.5-10.4.32-MariaDB

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `clinicdb`
--

-- --------------------------------------------------------
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `account`
--

DROP TABLE IF EXISTS `account`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `account` (
  `accountId` int(11) NOT NULL,
  `accountId` int(11) NOT NULL AUTO_INCREMENT,
  `regUsername` varchar(50) NOT NULL,
  `regPassword` varchar(255) NOT NULL,
  `regEmail` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
  `regEmail` varchar(255) NOT NULL,
  PRIMARY KEY (`accountId`),
  UNIQUE KEY `regEmail` (`regEmail`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `account`
--

INSERT INTO `account` (`accountId`, `regUsername`, `regPassword`, `regEmail`) VALUES
(1, 'josh', '$2y$12$b71yYr4GlW5d3hyLWXu4AeAjKm5AEprPLWjjMiD/BhR4ko3W4Mjl.', 'joshnoahfenol@gmail.com');

-- --------------------------------------------------------
LOCK TABLES `account` WRITE;
/*!40000 ALTER TABLE `account` DISABLE KEYS */;
INSERT INTO `account` VALUES (1,'asdf','$2y$10$37tptbtE7uh5B7UVxi2wYufoQsCJYpp3txH8L3kh9VjVZMPzmOneS','paredes0909548@gmail.com'),(2,'asdfg','$2y$10$kGci4PxdT3/KT4tGKW54GetN8y5S1Gnnb/4dpijZhatPZ9.K4cDbG','asd@gmail.com');
/*!40000 ALTER TABLE `account` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `appointment`
--

DROP TABLE IF EXISTS `appointment`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `appointment` (
  `appointmentId` int(11) NOT NULL,
  `appointmentId` int(11) NOT NULL AUTO_INCREMENT,
  `accountId` int(11) DEFAULT NULL,
  `doctorId` int(11) NOT NULL,
  `service` varchar(50) NOT NULL,
@@ -62,136 +64,117 @@ CREATE TABLE `appointment` (
  `apptTime` time NOT NULL,
  `reason` varchar(300) DEFAULT NULL,
  `status` varchar(20) NOT NULL DEFAULT 'Pending',
  `createdAt` timestamp NULL DEFAULT current_timestamp()
  `createdAt` timestamp NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`appointmentId`),
  UNIQUE KEY `noDoubleBooking` (`doctorId`,`apptDate`,`apptTime`),
  KEY `accountId` (`accountId`),
  CONSTRAINT `appointment_ibfk_1` FOREIGN KEY (`doctorId`) REFERENCES `doctor` (`doctorId`),
  CONSTRAINT `appointment_ibfk_2` FOREIGN KEY (`accountId`) REFERENCES `account` (`accountId`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `appointment`
--

INSERT INTO `appointment` (`appointmentId`, `accountId`, `doctorId`, `service`, `consultType`, `patientType`, `firstName`, `lastName`, `email`, `mobile`, `apptDate`, `apptTime`, `reason`, `status`, `createdAt`) VALUES
(1, NULL, 1, 'CT Scan', 'Online', 'New patient', 'Josh', 'Fenol', 'joshnoahfenol@gmail.com', '09052556331', '2026-12-14', '08:00:00', NULL, 'Pending', '2026-12-13 14:19:13');

-- --------------------------------------------------------
LOCK TABLES `appointment` WRITE;
/*!40000 ALTER TABLE `appointment` DISABLE KEYS */;
/*!40000 ALTER TABLE `appointment` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `contact`
--

DROP TABLE IF EXISTS `contact`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `contact` (
  `contactId` int(11) NOT NULL,
  `contactId` int(11) NOT NULL AUTO_INCREMENT,
  `accountId` int(11) NOT NULL,
  `email` varchar(255) NOT NULL,
  `mobile` varchar(20) NOT NULL,
  `street` varchar(150) NOT NULL,
  `barangay` varchar(100) NOT NULL,
  `city` varchar(100) NOT NULL,
  `province` varchar(100) NOT NULL,
  `zip` varchar(10) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
  `zip` varchar(10) NOT NULL,
  PRIMARY KEY (`contactId`),
  UNIQUE KEY `accountId` (`accountId`),
  CONSTRAINT `contact_ibfk_1` FOREIGN KEY (`accountId`) REFERENCES `account` (`accountId`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `contact`
--

INSERT INTO `contact` (`contactId`, `accountId`, `email`, `mobile`, `street`, `barangay`, `city`, `province`, `zip`) VALUES
(1, 1, 'joshnoahfenol@gmail.com', '09052556331', '007 Alas-as St.', '', 'ALFONSO', 'Cavite', '4123');

-- --------------------------------------------------------
LOCK TABLES `contact` WRITE;
/*!40000 ALTER TABLE `contact` DISABLE KEYS */;
INSERT INTO `contact` VALUES (1,1,'paredes0909548@gmail.com','09685006829','NA','Pascam II','485','Region IV-A','4107'),(2,2,'asd@gmail.com','09685006829','NA','asd','485','Region IV-A','4107');
/*!40000 ALTER TABLE `contact` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `doctor`
--

DROP TABLE IF EXISTS `doctor`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `doctor` (
  `doctorId` int(11) NOT NULL,
  `doctorId` int(11) NOT NULL AUTO_INCREMENT,
  `fullName` varchar(100) NOT NULL,
  `roleTitle` varchar(100) NOT NULL,
  `services` varchar(200) NOT NULL
  `services` varchar(200) NOT NULL,
  PRIMARY KEY (`doctorId`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `doctor`
--

INSERT INTO `doctor` (`doctorId`, `fullName`, `roleTitle`, `services`) VALUES
(1, 'Dr. Sample One, MD', 'Radiologist', 'CT Scan,X-ray'),
(2, 'Dr. Sample Two, MD', 'Radiologist', 'CT Scan,X-ray'),
(3, 'Dr. Sample Three, MD', 'Pathologist', 'Laboratory Testing,Urinalysis'),
(4, 'Dr. Sample Four, MD', 'General Physician', 'Laboratory Testing,Urinalysis'),
(5, 'Dr. Sample Five, MD', 'Urologist', 'Urinalysis'),
(6, 'Sample Six, RMT', 'Medical Technologist', 'Laboratory Testing,Urinalysis'),
(7, 'Sample Seven, RRT', 'Radiologic Technologist', 'X-ray,CT Scan'),
(8, 'Sample Eight, RN', 'Registered Nurse', 'Laboratory Testing');

-- --------------------------------------------------------
LOCK TABLES `doctor` WRITE;
/*!40000 ALTER TABLE `doctor` DISABLE KEYS */;
/*!40000 ALTER TABLE `doctor` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `doctoravailability`
--

DROP TABLE IF EXISTS `doctoravailability`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `doctoravailability` (
  `availabilityId` int(11) NOT NULL,
  `availabilityId` int(11) NOT NULL AUTO_INCREMENT,
  `doctorId` int(11) NOT NULL,
  `dayOfWeek` tinyint(4) NOT NULL
  `dayOfWeek` tinyint(4) NOT NULL,
  PRIMARY KEY (`availabilityId`),
  KEY `doctorId` (`doctorId`),
  CONSTRAINT `doctoravailability_ibfk_1` FOREIGN KEY (`doctorId`) REFERENCES `doctor` (`doctorId`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `doctoravailability`
--

INSERT INTO `doctoravailability` (`availabilityId`, `doctorId`, `dayOfWeek`) VALUES
(1, 1, 1),
(2, 1, 2),
(3, 1, 3),
(4, 1, 4),
(5, 1, 5),
(6, 1, 6),
(7, 2, 1),
(9, 2, 3),
(11, 2, 5),
(14, 3, 2),
(16, 3, 4),
(18, 3, 6),
(19, 4, 1),
(20, 4, 2),
(21, 4, 3),
(22, 4, 4),
(23, 4, 5),
(24, 4, 6),
(25, 5, 1),
(26, 5, 2),
(27, 5, 3),
(28, 5, 4),
(29, 5, 5),
(30, 5, 6),
(31, 6, 1),
(32, 6, 2),
(33, 6, 3),
(34, 6, 4),
(35, 6, 5),
(36, 6, 6),
(37, 7, 1),
(38, 7, 2),
(39, 7, 3),
(40, 7, 4),
(41, 7, 5),
(42, 7, 6),
(43, 8, 1),
(44, 8, 2),
(45, 8, 3),
(46, 8, 4),
(47, 8, 5),
(48, 8, 6);

-- --------------------------------------------------------
LOCK TABLES `doctoravailability` WRITE;
/*!40000 ALTER TABLE `doctoravailability` DISABLE KEYS */;
/*!40000 ALTER TABLE `doctoravailability` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `patientinfo`
--

DROP TABLE IF EXISTS `patientinfo`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `patientinfo` (
  `patientInfoId` int(11) NOT NULL,
  `patientInfoId` int(11) NOT NULL AUTO_INCREMENT,
  `accountId` int(11) NOT NULL,
  `firstName` varchar(50) NOT NULL,
  `middleName` varchar(50) DEFAULT NULL,
@@ -205,132 +188,30 @@ CREATE TABLE `patientinfo` (
  `idNumber` varchar(50) NOT NULL,
  `emergencyName` varchar(100) NOT NULL,
  `emergencyRelation` varchar(50) DEFAULT NULL,
  `emergencyMobile` varchar(20) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
  `emergencyMobile` varchar(20) NOT NULL,
  PRIMARY KEY (`patientInfoId`),
  UNIQUE KEY `accountId` (`accountId`),
  CONSTRAINT `patientinfo_ibfk_1` FOREIGN KEY (`accountId`) REFERENCES `account` (`accountId`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `patientinfo`
--

INSERT INTO `patientinfo` (`patientInfoId`, `accountId`, `firstName`, `middleName`, `lastName`, `suffix`, `birthDate`, `sex`, `civilStatus`, `nationality`, `idType`, `idNumber`, `emergencyName`, `emergencyRelation`, `emergencyMobile`) VALUES
(1, 1, 'Josh', '', 'Fenol', '', '0000-00-00', '', '', 'Filipino', '', '', '', '', '');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `account`
--
ALTER TABLE `account`
  ADD PRIMARY KEY (`accountId`),
  ADD UNIQUE KEY `regEmail` (`regEmail`);

--
-- Indexes for table `appointment`
--
ALTER TABLE `appointment`
  ADD PRIMARY KEY (`appointmentId`),
  ADD UNIQUE KEY `noDoubleBooking` (`doctorId`,`apptDate`,`apptTime`),
  ADD KEY `accountId` (`accountId`);

--
-- Indexes for table `contact`
--
ALTER TABLE `contact`
  ADD PRIMARY KEY (`contactId`),
  ADD UNIQUE KEY `accountId` (`accountId`);

--
-- Indexes for table `doctor`
--
ALTER TABLE `doctor`
  ADD PRIMARY KEY (`doctorId`);

--
-- Indexes for table `doctoravailability`
--
ALTER TABLE `doctoravailability`
  ADD PRIMARY KEY (`availabilityId`),
  ADD KEY `doctorId` (`doctorId`);

--
-- Indexes for table `patientinfo`
--
ALTER TABLE `patientinfo`
  ADD PRIMARY KEY (`patientInfoId`),
  ADD UNIQUE KEY `accountId` (`accountId`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `account`
--
ALTER TABLE `account`
  MODIFY `accountId` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `appointment`
--
ALTER TABLE `appointment`
  MODIFY `appointmentId` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `contact`
--
ALTER TABLE `contact`
  MODIFY `contactId` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `doctor`
--
ALTER TABLE `doctor`
  MODIFY `doctorId` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT for table `doctoravailability`
--
ALTER TABLE `doctoravailability`
  MODIFY `availabilityId` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=49;

--
-- AUTO_INCREMENT for table `patientinfo`
--
ALTER TABLE `patientinfo`
  MODIFY `patientInfoId` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `appointment`
--
ALTER TABLE `appointment`
  ADD CONSTRAINT `appointment_ibfk_1` FOREIGN KEY (`doctorId`) REFERENCES `doctor` (`doctorId`),
  ADD CONSTRAINT `appointment_ibfk_2` FOREIGN KEY (`accountId`) REFERENCES `account` (`accountId`);

--
-- Constraints for table `contact`
--
ALTER TABLE `contact`
  ADD CONSTRAINT `contact_ibfk_1` FOREIGN KEY (`accountId`) REFERENCES `account` (`accountId`);

--
-- Constraints for table `doctoravailability`
--
ALTER TABLE `doctoravailability`
  ADD CONSTRAINT `doctoravailability_ibfk_1` FOREIGN KEY (`doctorId`) REFERENCES `doctor` (`doctorId`);

--
-- Constraints for table `patientinfo`
--
ALTER TABLE `patientinfo`
  ADD CONSTRAINT `patientinfo_ibfk_1` FOREIGN KEY (`accountId`) REFERENCES `account` (`accountId`);
COMMIT;
LOCK TABLES `patientinfo` WRITE;
/*!40000 ALTER TABLE `patientinfo` DISABLE KEYS */;
INSERT INTO `patientinfo` VALUES (1,1,'Ashley','Doncillo','Paredes','','2026-12-04','Male','','Filipino','UMID','1234','Ashley Doncillo Paredes','','09685006829'),(2,2,'Ashley','Doncillo','Paredes','','2026-12-02','Female','Single','Filipino','UMID','1234','Ashley Doncillo Paredes','','09685006829');
/*!40000 ALTER TABLE `patientinfo` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-14 18:24:52