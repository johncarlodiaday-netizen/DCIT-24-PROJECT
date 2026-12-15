@ -1,321 +1,7 @@
-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Host: sql212.infinityfree.com
-- Generation Time: Dec 14, 2026 at 06:44 AM
-- Server version: 11.8.10-MariaDB
-- PHP Version: 8.4.28

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `if0_43611584_clinicdb`
--

-- --------------------------------------------------------

--
-- Table structure for table `account`
--

CREATE TABLE `account` (
  `accountId` int(11) NOT NULL,
  `regUsername` varchar(50) NOT NULL,
  `regPassword` varchar(255) NOT NULL,
  `regEmail` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `account`
--

INSERT INTO `account` (`accountId`, `regUsername`, `regPassword`, `regEmail`) VALUES
(2, 'asdf', '$2y$12$7n4O/l.NniPebCOJZQEmX.hE9ElKe7TNOQUJfxGyBChFrgJh6/t4i', 'asd@gmail.com'),
(3, 'abcd', '$2y$12$BtHhG2q3pqZa/mHk3pdTxOkU/j/HdSvWlrfBJeyGlDjoEM04UtEzm', 'sample@gmail.com');

-- --------------------------------------------------------

--
-- Table structure for table `appointment`
--

CREATE TABLE `appointment` (
  `appointmentId` int(11) NOT NULL,
  `accountId` int(11) DEFAULT NULL,
  `doctorId` int(11) NOT NULL,
  `service` varchar(50) NOT NULL,
  `consultType` varchar(20) NOT NULL,
  `patientType` varchar(20) NOT NULL,
  `firstName` varchar(50) NOT NULL,
  `lastName` varchar(50) NOT NULL,
  `email` varchar(255) NOT NULL,
  `mobile` varchar(20) NOT NULL,
  `apptDate` date NOT NULL,
  `apptTime` time NOT NULL,
  `reason` varchar(300) DEFAULT NULL,
  `status` varchar(20) NOT NULL DEFAULT 'Pending',
  `createdAt` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `appointment`
--

INSERT INTO `appointment` (`appointmentId`, `accountId`, `doctorId`, `service`, `consultType`, `patientType`, `firstName`, `lastName`, `email`, `mobile`, `apptDate`, `apptTime`, `reason`, `status`, `createdAt`) VALUES
(2, 2, 1, 'CT Scan', 'Online', 'New patient', 'Ashley', 'Paredes', 'paredes0909548@gmail.com', '09685006829', '2026-12-15', '10:00:00', NULL, 'Pending', '2026-12-14 11:42:27');

-- --------------------------------------------------------

--
-- Table structure for table `contact`
--

CREATE TABLE `contact` (
  `contactId` int(11) NOT NULL,
  `accountId` int(11) NOT NULL,
  `email` varchar(255) NOT NULL,
  `mobile` varchar(20) NOT NULL,
  `street` varchar(150) NOT NULL,
  `barangay` varchar(100) NOT NULL,
  `city` varchar(100) NOT NULL,
  `province` varchar(100) NOT NULL,
  `zip` varchar(10) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `contact`
--

INSERT INTO `contact` (`contactId`, `accountId`, `email`, `mobile`, `street`, `barangay`, `city`, `province`, `zip`) VALUES
(2, 2, 'asd@gmail.com', '09685006829', 'NA', 'asd', '485', 'Region IV-A', '1234'),
(3, 3, 'sample@gmail.com', '09123456789', 'abcd', 'abcd', 'abcd', 'abcd', '1234');

-- --------------------------------------------------------

--
-- Table structure for table `doctor`
--

CREATE TABLE `doctor` (
  `doctorId` int(11) NOT NULL,
  `fullName` varchar(100) NOT NULL,
  `roleTitle` varchar(100) NOT NULL,
  `services` varchar(200) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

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

--
-- Table structure for table `doctoravailability`
--

CREATE TABLE `doctoravailability` (
  `availabilityId` int(11) NOT NULL,
  `doctorId` int(11) NOT NULL,
  `dayOfWeek` tinyint(4) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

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

--
-- Table structure for table `patientinfo`
--

CREATE TABLE `patientinfo` (
  `patientInfoId` int(11) NOT NULL,
  `accountId` int(11) NOT NULL,
  `firstName` varchar(50) NOT NULL,
  `middleName` varchar(50) DEFAULT NULL,
  `lastName` varchar(50) NOT NULL,
  `suffix` varchar(10) DEFAULT NULL,
  `birthDate` date NOT NULL,
  `sex` varchar(20) NOT NULL,
  `civilStatus` varchar(20) NOT NULL,
  `nationality` varchar(50) NOT NULL,
  `idType` varchar(50) NOT NULL,
  `idNumber` varchar(50) NOT NULL,
  `emergencyName` varchar(100) NOT NULL,
  `emergencyRelation` varchar(50) DEFAULT NULL,
  `emergencyMobile` varchar(20) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `patientinfo`
--

INSERT INTO `patientinfo` (`patientInfoId`, `accountId`, `firstName`, `middleName`, `lastName`, `suffix`, `birthDate`, `sex`, `civilStatus`, `nationality`, `idType`, `idNumber`, `emergencyName`, `emergencyRelation`, `emergencyMobile`) VALUES
(2, 2, 'Ashley', 'Doncillo', 'Paredes', '', '0000-00-00', '', '', 'Filipino', '', '1234', 'Ashley Doncillo Paredes', 'akoito', '09685006829'),
(3, 3, 'abc', '', 'abc', '', '2026-12-01', 'Male', '', 'Filipino', 'PhilSys National ID', '12341134123412341', '09123456789', '', '09123456789');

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
  MODIFY `accountId` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `appointment`
--
ALTER TABLE `appointment`
  MODIFY `appointmentId` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `contact`
--
ALTER TABLE `contact`
  MODIFY `contactId` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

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
  MODIFY `patientInfoId` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `appointment`
--
ALTER TABLE `appointment`
  ADD CONSTRAINT `appointment_ibfk_1` FOREIGN KEY (`doctorId`) REFERENCES `doctor` (`doctorId`),
  ADD CONSTRAINT `appointment_ibfk_2` FOREIGN KEY (`accountId`) REFERENCES `account` (`accountId`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
use clinicdb;
select * from account;
select * from appointment;
select * from contact;
select * from doctor;
select * from doctoravailability;
select * from patientinfo;