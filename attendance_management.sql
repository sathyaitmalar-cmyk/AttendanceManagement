-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1:3310
-- Generation Time: May 29, 2026 at 06:39 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.1.25

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `attendance_management`
--

-- --------------------------------------------------------

--
-- Table structure for table `attendance`
--

CREATE TABLE `attendance` (
  `id` int(11) NOT NULL,
  `employee_id` int(11) NOT NULL,
  `attendance_date` date NOT NULL,
  `status` enum('P','A','L','HD','WFH') DEFAULT 'P',
  `check_in` time DEFAULT NULL,
  `photo_in` varchar(255) DEFAULT NULL,
  `check_out` time DEFAULT NULL,
  `photo_out` varchar(255) DEFAULT NULL,
  `remarks` varchar(255) DEFAULT NULL,
  `latitude_in` decimal(11,7) DEFAULT NULL,
  `longitude_in` decimal(11,7) DEFAULT NULL,
  `latitude_out` decimal(11,7) DEFAULT NULL,
  `longitude_out` decimal(11,7) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `attendance`
--

INSERT INTO `attendance` (`id`, `employee_id`, `attendance_date`, `status`, `check_in`, `photo_in`, `check_out`, `photo_out`, `remarks`, `latitude_in`, `longitude_in`, `latitude_out`, `longitude_out`, `created_at`, `updated_at`) VALUES
(1, 1, '2026-05-28', 'P', '15:30:14', 'face1.jpg', '15:32:50', 'face_out.jpg', 'Office Check-In', 10.7904832, 78.7046721, 10.7904832, 78.7046721, '2026-05-28 10:00:14', '2026-05-28 10:02:50');

-- --------------------------------------------------------

--
-- Table structure for table `employees`
--

CREATE TABLE `employees` (
  `id` int(11) NOT NULL,
  `emp_code` varchar(20) NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(100) DEFAULT NULL,
  `mobile` varchar(20) NOT NULL,
  `password` varchar(255) NOT NULL,
  `department` varchar(100) DEFAULT NULL,
  `designation` varchar(100) DEFAULT NULL,
  `role_id` int(11) DEFAULT NULL,
  `face_image` varchar(255) DEFAULT NULL,
  `profile_image` varchar(255) DEFAULT NULL,
  `status` enum('Y','N') DEFAULT 'Y',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `last_login` datetime DEFAULT NULL,
  `face_registered` enum('Y','N') DEFAULT 'N',
  `bearer_token` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `employees`
--

INSERT INTO `employees` (`id`, `emp_code`, `name`, `email`, `mobile`, `password`, `department`, `designation`, `role_id`, `face_image`, `profile_image`, `status`, `created_at`, `updated_at`, `last_login`, `face_registered`, `bearer_token`) VALUES
(5, 'MG-IT-006', 'SATHYA', 'arun@gmail.com', '9384412743', '$2b$10$KtdnIZlOTJI.qnB/pbhZKuOXDED.2Nts06A28x.3dj0cr/YRCiexe', 'IT', 'Developer', 1, NULL, NULL, 'Y', '2026-05-28 12:18:31', '2026-05-28 12:19:29', '2026-05-28 17:49:29', 'N', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NSwicm9sZV9pZCI6MSwiaWF0IjoxNzc5OTcwNzY5LCJleHAiOjE3ODAwNTcxNjl9.194Ap6BJkfkqnn5a1khMHThEp-I2o7Q0NuFdLwvOtb0'),
(6, 'EM-IT-01', 'Saratha', 'saratha@gmail.com', '9876578997', '$2b$10$0bZ7mFAE5OgUJrFSQsLyBeq6vdCdqppf/4pUAntDMVp3.TwuaW52q', 'it', 'developer', 1, '/uploads/1780028957304-WhatsApp Image 2026-05-27 at 9.58.47 AM.jpeg', '/uploads/1780028928227-WhatsApp Image 2026-05-27 at 9.58.47 AM.jpeg', 'Y', '2026-05-28 12:20:54', '2026-05-29 04:29:17', NULL, 'Y', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `leaves`
--

CREATE TABLE `leaves` (
  `id` int(11) NOT NULL,
  `employee_id` int(11) NOT NULL,
  `leave_type` varchar(50) DEFAULT NULL,
  `reason` text DEFAULT NULL,
  `from_date` date DEFAULT NULL,
  `to_date` date DEFAULT NULL,
  `status` enum('PENDING','APPROVED','REJECTED') DEFAULT 'PENDING',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `menus`
--

CREATE TABLE `menus` (
  `id` int(11) NOT NULL,
  `menu_name` varchar(100) NOT NULL,
  `path` varchar(255) NOT NULL,
  `icon` varchar(100) DEFAULT NULL,
  `status` enum('Y','N') DEFAULT 'Y',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `menus`
--

INSERT INTO `menus` (`id`, `menu_name`, `path`, `icon`, `status`, `created_at`, `updated_at`) VALUES
(1, 'Dashboard', '/dashboard', 'dashboard', 'Y', '2026-05-28 07:49:29', '2026-05-28 07:49:29'),
(2, 'Employees', '/employees', 'people', 'Y', '2026-05-28 07:49:29', '2026-05-28 07:49:29'),
(3, 'Attendance', '/attendance', 'calendar', 'Y', '2026-05-28 07:49:29', '2026-05-28 07:49:29'),
(4, 'Leaves', '/leaves', 'event_note', 'Y', '2026-05-28 07:49:29', '2026-05-28 07:49:29'),
(5, 'Reports', '/reports', 'bar_chart', 'Y', '2026-05-28 07:49:29', '2026-05-28 07:49:29'),
(6, 'Roles', '/roles', 'security', 'Y', '2026-05-28 07:49:29', '2026-05-28 07:49:29');

-- --------------------------------------------------------

--
-- Table structure for table `roles`
--

CREATE TABLE `roles` (
  `id` int(11) NOT NULL,
  `role_name` varchar(100) NOT NULL,
  `status` enum('Y','N') DEFAULT 'Y',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `roles`
--

INSERT INTO `roles` (`id`, `role_name`, `status`, `created_at`, `updated_at`) VALUES
(1, 'Admin', 'Y', '2026-05-28 07:48:58', '2026-05-28 07:48:58'),
(2, 'HR', 'Y', '2026-05-28 07:48:58', '2026-05-28 07:48:58'),
(3, 'Employee', 'Y', '2026-05-28 07:48:58', '2026-05-28 07:48:58');

-- --------------------------------------------------------

--
-- Table structure for table `role_menus`
--

CREATE TABLE `role_menus` (
  `id` int(11) NOT NULL,
  `role_id` int(11) NOT NULL,
  `menu_id` int(11) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `role_menus`
--

INSERT INTO `role_menus` (`id`, `role_id`, `menu_id`, `created_at`) VALUES
(1, 1, 1, '2026-05-28 07:50:11'),
(2, 1, 2, '2026-05-28 07:50:11'),
(3, 1, 3, '2026-05-28 07:50:11'),
(4, 1, 4, '2026-05-28 07:50:11'),
(5, 1, 5, '2026-05-28 07:50:11'),
(6, 1, 6, '2026-05-28 07:50:11'),
(7, 2, 1, '2026-05-28 07:51:22'),
(8, 2, 2, '2026-05-28 07:51:22'),
(9, 2, 3, '2026-05-28 07:51:22'),
(10, 2, 4, '2026-05-28 07:51:22'),
(11, 2, 5, '2026-05-28 07:51:22'),
(12, 3, 1, '2026-05-28 07:51:38'),
(13, 3, 3, '2026-05-28 07:51:38'),
(14, 3, 4, '2026-05-28 07:51:38');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `attendance`
--
ALTER TABLE `attendance`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `employees`
--
ALTER TABLE `employees`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `emp_code` (`emp_code`),
  ADD UNIQUE KEY `mobile` (`mobile`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indexes for table `leaves`
--
ALTER TABLE `leaves`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `menus`
--
ALTER TABLE `menus`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `roles`
--
ALTER TABLE `roles`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `role_menus`
--
ALTER TABLE `role_menus`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `attendance`
--
ALTER TABLE `attendance`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `employees`
--
ALTER TABLE `employees`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `leaves`
--
ALTER TABLE `leaves`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `menus`
--
ALTER TABLE `menus`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `roles`
--
ALTER TABLE `roles`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `role_menus`
--
ALTER TABLE `role_menus`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
