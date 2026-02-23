-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Feb 19, 2026 at 09:59 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `geduconnect_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `about_us`
--

CREATE TABLE `about_us` (
  `id` int(11) NOT NULL,
  `heading` varchar(255) DEFAULT NULL,
  `subheading` varchar(255) DEFAULT NULL,
  `paragraph1` text DEFAULT NULL,
  `paragraph2` text DEFAULT NULL,
  `paragraph3` text DEFAULT NULL,
  `image_url` varchar(500) DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT 1,
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `admins`
--

CREATE TABLE `admins` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(150) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('admin','counsellor') DEFAULT 'admin',
  `is_active` tinyint(1) DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `admins`
--

INSERT INTO `admins` (`id`, `name`, `email`, `password`, `role`, `is_active`, `created_at`) VALUES
(1, 'Super Admin', 'admin@geduconnect.com', '$2b$10$SKWSCp9zXilDKHK8VEYcQu5OBbploE0Z4pFID6oJusRpTJyfsRnKW', 'admin', 1, '2026-02-08 15:28:30');

-- --------------------------------------------------------

--
-- Table structure for table `blogs`
--

CREATE TABLE `blogs` (
  `id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `slug` varchar(255) NOT NULL,
  `excerpt` text DEFAULT NULL,
  `content` longtext DEFAULT NULL,
  `image_url` varchar(255) DEFAULT NULL,
  `meta_title` varchar(255) DEFAULT NULL,
  `meta_description` text DEFAULT NULL,
  `sort_order` int(11) DEFAULT 1,
  `is_active` tinyint(4) DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `category` varchar(255) DEFAULT NULL,
  `tags` text DEFAULT NULL,
  `author_name` varchar(255) DEFAULT NULL,
  `reading_time` varchar(100) DEFAULT NULL,
  `featured` tinyint(1) DEFAULT 0,
  `status` varchar(50) DEFAULT 'draft',
  `published_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `blogs`
--

INSERT INTO `blogs` (`id`, `title`, `slug`, `excerpt`, `content`, `image_url`, `meta_title`, `meta_description`, `sort_order`, `is_active`, `created_at`, `category`, `tags`, `author_name`, `reading_time`, `featured`, `status`, `published_at`) VALUES
(1, 'qwqwfqwfq', 'qwqwfqwfq', 'qwfqwf', 'qwfqwfqw', '/uploads/blogs/1770923990478-44218470.webp', 'wqfqw', 'wqwfwqfqwfqwf', 1, 1, '2026-02-11 20:12:13', NULL, NULL, NULL, NULL, 0, 'draft', NULL),
(2, 'wefwef', 'wefwef', 'wfwefwef', 'wefwefw', '/uploads/blogs/1771011480834-601324144.webp', 'ewfwe', 'ewewfwef', 1, 1, '2026-02-12 19:29:02', NULL, NULL, NULL, NULL, 0, 'draft', NULL),
(3, 'efwefwefw', 'efwefwefw', 'ewfwfwefwef', 'fwefwfwefwef', '/uploads/blogs/1771010883862-939636770.png', 'ewf', 'fwefwefwe', 10, 1, '2026-02-12 19:32:24', NULL, NULL, NULL, NULL, 0, 'draft', NULL),
(4, 'Neelam Maam Birthday', 'neelam-maam-birthday', 'Neelam Ma\'am Birthday celebration with G Educonnect family in Raja Park Jaipur Offuce', '<section style=\"padding:60px 0; background:#f9fafb;\">\r\n  <div style=\"margin:auto; padding:0 20px;\">\r\n\r\n    <!-- 2 COLUMN LAYOUT -->\r\n    <div style=\"\r\n      display:grid;\r\n      grid-template-columns:2fr 1.5fr;\r\n      gap:40px;\r\n      align-items:start;\r\n    \">\r\n\r\n      <!-- LEFT CONTENT -->\r\n      <div style=\"width:100%;\">\r\n\r\n        <!-- HERO TITLE (NO IMAGE) -->\r\n        <div style=\"\r\n          background:#892c40;\r\n          padding:60px 30px;\r\n          border-radius:18px;\r\n          margin-bottom:30px;\r\n          text-align:center;\r\n        \">\r\n          <h1 style=\"\r\n            color:#fff;\r\n            font-size:34px;\r\n            font-weight:700;\r\n            margin:0;\r\n          \">\r\n            How Consultant Networks Boost Admissions\r\n          </h1>\r\n        </div>\r\n\r\n        <!-- ARTICLE BOX -->\r\n        <div style=\"line-height:1.9; font-size:16px; color:#333;\">\r\n\r\n          <p style=\"margin-bottom:16px;\">\r\n            In today’s competitive education landscape, colleges and universities need smarter ways to reach students. Traditional marketing alone is not enough. This is where consultant networks make a big difference.\r\n          </p>\r\n\r\n          <p style=\"margin-bottom:16px;\">\r\n            Education consultants act as a bridge between institutions and students. They guide students in choosing the right course and college while helping institutions connect with genuine applicants. The result? Faster, smoother, and more effective admissions.\r\n          </p>\r\n\r\n          <h3 style=\"margin-top:28px; margin-bottom:12px; color:#5F1D2B;\">\r\n            What Are Consultant Networks?\r\n          </h3>\r\n\r\n          <ul style=\"padding-left:20px; margin-bottom:18px;\">\r\n            <li>Education counselors</li>\r\n            <li>Career advisors</li>\r\n            <li>Admission consultants</li>\r\n          </ul>\r\n\r\n          <h3 style=\"margin-top:28px; margin-bottom:12px; color:#5F1D2B;\">\r\n            How They Boost Admissions\r\n          </h3>\r\n\r\n          <ul style=\"padding-left:20px; margin-bottom:18px;\">\r\n            <li><b>Wider Reach:</b> More regional exposure</li>\r\n            <li><b>Better Quality Leads:</b> Serious applicants</li>\r\n            <li><b>Faster Conversions:</b> Higher confirmations</li>\r\n            <li><b>Cost-Effective Marketing:</b> Pay per admission</li>\r\n            <li><b>Personalized Support:</b> Step-by-step guidance</li>\r\n            <li><b>Stronger Brand Visibility:</b> Improved credibility</li>\r\n          </ul>\r\n\r\n          <h3 style=\"margin-top:28px; margin-bottom:12px; color:#5F1D2B;\">\r\n            Quick Benefits Overview\r\n          </h3>\r\n\r\n          <table style=\"\r\n            width:100%;\r\n            border-collapse:collapse;\r\n            margin:20px 0;\r\n            box-shadow:0 4px 12px rgba(0,0,0,0.06);\r\n            background:#fff;\r\n            border-radius:10px;\r\n            overflow:hidden;\r\n          \">\r\n            <tr style=\"background:#892c40; color:#fff;\">\r\n              <th style=\"padding:12px; text-align:left;\">Benefit</th>\r\n              <th style=\"padding:12px; text-align:left;\">Result</th>\r\n            </tr>\r\n            <tr>\r\n              <td style=\"padding:12px; border-bottom:1px solid #eee;\">Wider Reach</td>\r\n              <td style=\"padding:12px; border-bottom:1px solid #eee;\">More inquiries</td>\r\n            </tr>\r\n            <tr>\r\n              <td style=\"padding:12px; border-bottom:1px solid #eee;\">Quality Screening</td>\r\n              <td style=\"padding:12px; border-bottom:1px solid #eee;\">Better student fit</td>\r\n            </tr>\r\n            <tr>\r\n              <td style=\"padding:12px; border-bottom:1px solid #eee;\">Faster Decisions</td>\r\n              <td style=\"padding:12px; border-bottom:1px solid #eee;\">Higher conversions</td>\r\n            </tr>\r\n            <tr>\r\n              <td style=\"padding:12px; border-bottom:1px solid #eee;\">Lower Costs</td>\r\n              <td style=\"padding:12px; border-bottom:1px solid #eee;\">Better ROI</td>\r\n            </tr>\r\n            <tr>\r\n              <td style=\"padding:12px;\">Student Support</td>\r\n              <td style=\"padding:12px;\">Smoother admissions</td>\r\n            </tr>\r\n          </table>\r\n\r\n          <h3 style=\"margin-top:28px; margin-bottom:12px; color:#5F1D2B;\">\r\n            Final Thoughts\r\n          </h3>\r\n\r\n          <p style=\"margin-bottom:16px;\">\r\n            Consultant networks are more than just admission partners — they are growth drivers that help institutions expand reach and maintain consistent enrollments.\r\n          </p>\r\n\r\n        </div>\r\n      </div>\r\n\r\n    </div>\r\n  </div>\r\n</section>\r\n', '/uploads/blogs/1771066578753-650901456.jpeg', 'fwewe', 'wefffffffff', 1, 1, '2026-02-13 19:39:23', 'Birthday', 'birthday', 'Farhan', '5 min read', 0, 'published', '2026-02-10 00:00:00');

-- --------------------------------------------------------

--
-- Table structure for table `career_faqs`
--

CREATE TABLE `career_faqs` (
  `id` int(11) NOT NULL,
  `question` varchar(255) DEFAULT NULL,
  `answer` text DEFAULT NULL,
  `is_active` tinyint(4) DEFAULT 1,
  `sort_order` int(11) DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `career_jobs`
--

CREATE TABLE `career_jobs` (
  `id` int(11) NOT NULL,
  `position` varchar(255) DEFAULT NULL,
  `location` varchar(255) DEFAULT NULL,
  `experience` varchar(100) DEFAULT NULL,
  `salary` varchar(100) DEFAULT NULL,
  `is_active` tinyint(4) DEFAULT 1,
  `sort_order` int(11) DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `status` enum('Open','Closed') DEFAULT 'Open'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `career_page`
--

CREATE TABLE `career_page` (
  `id` int(11) NOT NULL,
  `heading` varchar(255) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `email` varchar(150) DEFAULT NULL,
  `image_url` varchar(255) DEFAULT NULL,
  `is_active` tinyint(4) DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `clients`
--

CREATE TABLE `clients` (
  `id` int(11) NOT NULL,
  `name` varchar(150) DEFAULT NULL,
  `sort_order` int(11) DEFAULT 1,
  `logo_url` varchar(255) DEFAULT NULL,
  `is_active` tinyint(4) DEFAULT 1,
  `description` text DEFAULT NULL,
  `type` varchar(50) DEFAULT 'client'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `clients`
--

INSERT INTO `clients` (`id`, `name`, `sort_order`, `logo_url`, `is_active`, `description`, `type`) VALUES
(1, 'GLA ONLINE', 1, 'uploads/clients/1770810688050.png', 1, 'Achieve hyper-personalized customer experience using the power of data.', 'client'),
(2, 'LPU ONLINE', 2, 'uploads/clients/1770810705101.png', NULL, NULL, 'client'),
(3, 'VIVEKANANDA GLOBAL UNIVERSITY', 3, 'uploads/clients/1770810724559.png', NULL, NULL, 'client'),
(4, 'CHANDIGARH UNIVERSITY', 4, 'uploads/clients/1770810832805.png', 1, NULL, 'client'),
(5, 'SURESH GYAN VIHAR UNIVERSITY', 5, 'uploads/clients/1770810885551.png', 1, NULL, 'client'),
(6, 'VGU ONLINE', 6, 'uploads/clients/1770810906399.png', 1, NULL, 'client'),
(7, 'AMITY UNIVERSITY ONLINE', 7, 'uploads/clients/1770810927062.png', 1, NULL, 'client'),
(8, 'SHARDA UNIVERSITY ONLINE', 8, 'uploads/clients/1770810947390.png', 1, NULL, 'client'),
(9, 'JAIN UNIVERSITY ONLINE', 9, 'uploads/clients/1770811024007.png', 1, NULL, 'client'),
(10, 'NMIMS ONLINE', 10, 'uploads/clients/1770811051590.png', 1, NULL, 'client'),
(11, 'VGU DISTANCE', 11, 'uploads/clients/1770811077879.png', 1, NULL, 'client'),
(12, 'SGVU DISTANCE', 12, 'uploads/clients/1770811092364.png', 1, NULL, 'client'),
(13, 'DY PATIL ONLINE', 14, 'uploads/clients/1770811116469.png', 1, NULL, 'client'),
(14, 'ONLINE MANIPAL UNIVERSITY JAIPUR', 13, 'uploads/clients/1770811155198.png', 1, NULL, 'client'),
(15, 'SIKKIM MANIPAL UNIVERSITY ONLINE', 16, 'uploads/clients/1770811186697.png', 1, NULL, 'client'),
(16, 'JECRC UNIVERSITY', 17, 'uploads/clients/1770811259040.png', 1, NULL, 'client'),
(17, 'CU ONLINE', 19, 'uploads/clients/1770811306046.png', 1, NULL, 'client'),
(18, 'qdwqqwd', 20, 'uploads/clients/1770924062864.png', 1, '', 'partner');

-- --------------------------------------------------------

--
-- Table structure for table `clients_page`
--

CREATE TABLE `clients_page` (
  `id` int(11) NOT NULL,
  `page_title` varchar(255) DEFAULT NULL,
  `meta_title` varchar(255) DEFAULT NULL,
  `meta_description` text DEFAULT NULL,
  `intro_heading` varchar(255) DEFAULT NULL,
  `intro_paragraph1` text DEFAULT NULL,
  `intro_paragraph2` text DEFAULT NULL,
  `intro_image_url` varchar(255) DEFAULT NULL,
  `clients_heading` varchar(255) DEFAULT NULL,
  `clients_subheading` text DEFAULT NULL,
  `partners_heading` varchar(255) DEFAULT NULL,
  `partners_subheading` text DEFAULT NULL,
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `clients_page_content`
--

CREATE TABLE `clients_page_content` (
  `id` int(11) NOT NULL,
  `hero_title` varchar(255) DEFAULT NULL,
  `hero_subtitle` text DEFAULT NULL,
  `hero_image_url` varchar(255) DEFAULT NULL,
  `section_title` varchar(255) DEFAULT NULL,
  `section_description` text DEFAULT NULL,
  `section_image_url` varchar(255) DEFAULT NULL,
  `is_active` tinyint(4) DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `clients_page_content`
--

INSERT INTO `clients_page_content` (`id`, `hero_title`, `hero_subtitle`, `hero_image_url`, `section_title`, `section_description`, `section_image_url`, `is_active`, `created_at`) VALUES
(1, 'Clients & Partners', '', '/uploads/clients-page/1771489971956.avif', 'Our Clients & Partners', 'At G Educonnect, we’re proud to work with a growing community of universities, education platforms, and technology providers that share our mission: to make education more accessible, scalable, and student-centric.\r\n\r\nOver the years, we’ve built lasting partnerships with institutions across India—supporting them in student recruitment, digital transformation, publishing, and CRM/ERP implementation. Our partners include top-ranking universities, dynamic education consultants, edtech firms, publishing houses, and aggregator platforms that help us drive meaningful impact in the education sector.', '/uploads/clients-page/1771489475967.png', 1, '2026-02-19 07:45:33');

-- --------------------------------------------------------

--
-- Table structure for table `email_logs`
--

CREATE TABLE `email_logs` (
  `id` int(11) NOT NULL,
  `to_email` varchar(150) DEFAULT NULL,
  `subject` varchar(200) DEFAULT NULL,
  `status` enum('sent','failed') DEFAULT 'sent',
  `error` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `enquiries`
--

CREATE TABLE `enquiries` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(150) NOT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `service_type` varchar(100) DEFAULT NULL,
  `message` text DEFAULT NULL,
  `source` varchar(100) DEFAULT 'website',
  `status` enum('new','contacted','closed') DEFAULT 'new',
  `assigned_to` int(11) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `faqs`
--

CREATE TABLE `faqs` (
  `id` int(11) NOT NULL,
  `question` varchar(255) DEFAULT NULL,
  `answer` text DEFAULT NULL,
  `is_active` tinyint(4) DEFAULT 1,
  `sort_order` int(11) DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `faqs`
--

INSERT INTO `faqs` (`id`, `question`, `answer`, `is_active`, `sort_order`) VALUES
(1, 'What is G Educonnect?', 'G Educonnect is an educational platform offering admissions, CRM/ERP, and more.', 1, 1);

-- --------------------------------------------------------

--
-- Table structure for table `gallery`
--

CREATE TABLE `gallery` (
  `id` int(11) NOT NULL,
  `title` varchar(255) DEFAULT NULL,
  `caption` text DEFAULT NULL,
  `location` varchar(255) DEFAULT NULL,
  `date` date DEFAULT NULL,
  `image_url` varchar(255) DEFAULT NULL,
  `category` varchar(100) DEFAULT NULL,
  `sort_order` int(11) DEFAULT 1,
  `is_active` tinyint(4) DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `gallery`
--

INSERT INTO `gallery` (`id`, `title`, `caption`, `location`, `date`, `image_url`, `category`, `sort_order`, `is_active`, `created_at`) VALUES
(2, 'efwef', 'wefwefwe', 'weefwefwe', '2026-02-12', '/uploads/gallery/1771000981982-958865061.webp', 'General', 1, 1, '2026-02-12 19:40:18'),
(3, 'eefwf', 'wfffffffffffff', 'qqqqqwe', '2026-02-12', '/uploads/gallery/1771000991525-731190273.png', 'General', 2, 1, '2026-02-13 16:25:06');

-- --------------------------------------------------------

--
-- Table structure for table `home_about`
--

CREATE TABLE `home_about` (
  `id` int(11) NOT NULL,
  `heading` varchar(255) DEFAULT NULL,
  `subheading` varchar(255) DEFAULT NULL,
  `paragraph1` text DEFAULT NULL,
  `paragraph2` text DEFAULT NULL,
  `paragraph3` text DEFAULT NULL,
  `image_url` varchar(500) DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT 1,
  `founder_message` text DEFAULT NULL,
  `founder_name` varchar(255) DEFAULT NULL,
  `mission` text DEFAULT NULL,
  `vision` text DEFAULT NULL,
  `founder_image_url` varchar(255) DEFAULT NULL,
  `home_image_url` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `home_about`
--

INSERT INTO `home_about` (`id`, `heading`, `subheading`, `paragraph1`, `paragraph2`, `paragraph3`, `image_url`, `is_active`, `founder_message`, `founder_name`, `mission`, `vision`, `founder_image_url`, `home_image_url`) VALUES
(1, 'About Us', 'Empowering Education Through Institutional & Consultant Partnerships', 'G Educonnect is India’s fastest-growing university partnership network dedicated to connecting institutions, consultants, and students. We have emerged as a trusted B2B partner for universities and educational institutions aiming to scale admissions, enhance academic publishing, and adopt education-specific technology solutions.', 'We specialize in supporting online, distance, and regular program admissions by leveraging a robust network of over 750 active education consultants across India. Whether you’re a university looking to increase enrollments or a consultant seeking connections with top institutions, we make those connections seamless, scalable, and success-driven.', 'Beyond admissions, we offer publishing and book printing services for universities and provide ERP/CRM solutions tailored to educational institutions—helping you modernize operations and deliver a future-ready learning experience.', '/uploads/about/1771483404611-597554519.png', 1, 'At G Educonnect, we streamline the admissions process, offering universities seamless solutions that cater to both institutional needs and student requirements. Our accredited services across offline, online, and distance learning platforms are designed to enhance your educational offerings, enabling you to publish courses that align with your institutional goals and vision. With a strong global presence, we have successfully connected over 500 consultant networks to educational opportunities worldwide. Founded in 2007, our parent company, Global Education, pioneered distance learning program admissions. G Educonnect, established in 2023, specializes in online and regular learning program admissions. Together, we offer innovative partnerships that allow you to stay ahead in education delivery while retaining full control over your curriculum. Partner with G Educonnect to unlock new possibilities for your institution and ensure a future-ready learning experience for students.', 'Sandeep Sharma, CEO & Founder', 'To simplify and scale education delivery through strategic partnerships, consultant networks, and innovative technology.', 'To be India’s most trusted B2B partner in the education ecosystem, helping institutions and consultants thrive in a digital-first world.', '/uploads/about/1771483404613-954310575.jpg', '/uploads/about/1771483702364-727831220.jpg');

-- --------------------------------------------------------

--
-- Table structure for table `home_hero`
--

CREATE TABLE `home_hero` (
  `id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `subtitle` text DEFAULT NULL,
  `primary_cta_text` varchar(100) DEFAULT NULL,
  `primary_cta_link` varchar(255) DEFAULT NULL,
  `secondary_cta_text` varchar(100) DEFAULT NULL,
  `secondary_cta_link` varchar(255) DEFAULT NULL,
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `home_hero`
--

INSERT INTO `home_hero` (`id`, `title`, `subtitle`, `primary_cta_text`, `primary_cta_link`, `secondary_cta_text`, `secondary_cta_link`, `updated_at`) VALUES
(1, 'India’s Fastest-Growing University Partnership Network', 'Enabling admissions, and tech for universities and consultants to grow faster.', 'consult now', '', 'learn more ', '', '2026-02-13 16:23:02');

-- --------------------------------------------------------

--
-- Table structure for table `home_hero_images`
--

CREATE TABLE `home_hero_images` (
  `id` int(11) NOT NULL,
  `hero_id` int(11) NOT NULL,
  `image_url` varchar(255) NOT NULL,
  `sort_order` int(11) DEFAULT 1,
  `title` int(11) DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `home_hero_images`
--

INSERT INTO `home_hero_images` (`id`, `hero_id`, `image_url`, `sort_order`, `title`) VALUES
(6, 1, '/uploads/hero/1771065986726-663330052.png', 1, 1);

-- --------------------------------------------------------

--
-- Table structure for table `home_highlights`
--

CREATE TABLE `home_highlights` (
  `id` int(11) NOT NULL,
  `label` varchar(100) DEFAULT NULL,
  `value` int(11) DEFAULT NULL,
  `is_active` tinyint(4) DEFAULT 1,
  `sort_order` int(11) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `home_highlights`
--

INSERT INTO `home_highlights` (`id`, `label`, `value`, `is_active`, `sort_order`) VALUES
(1, 'Students Enrolled', 100000, 1, 1),
(2, 'Years of Experience', 17, 1, 2),
(3, 'Consultants Network', 750, 1, 3),
(4, 'University Partners', 25, 1, 4),
(5, 'Publications', 10, 1, 5);

-- --------------------------------------------------------

--
-- Table structure for table `job_applications`
--

CREATE TABLE `job_applications` (
  `id` int(11) NOT NULL,
  `job_id` int(11) DEFAULT NULL,
  `name` varchar(150) DEFAULT NULL,
  `email` varchar(150) DEFAULT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `resume_url` varchar(255) DEFAULT NULL,
  `message` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `login_logs`
--

CREATE TABLE `login_logs` (
  `id` int(11) NOT NULL,
  `admin_id` int(11) NOT NULL,
  `ip_address` varchar(45) DEFAULT NULL,
  `user_agent` text DEFAULT NULL,
  `logged_in_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `services`
--

CREATE TABLE `services` (
  `id` int(11) NOT NULL,
  `title` varchar(150) NOT NULL,
  `description` text DEFAULT NULL,
  `icon_url` varchar(255) DEFAULT NULL,
  `image_url` varchar(500) DEFAULT NULL,
  `sort_order` int(11) DEFAULT 1,
  `is_active` tinyint(1) DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `slug` varchar(255) DEFAULT NULL,
  `hero_title` varchar(255) DEFAULT NULL,
  `hero_subtitle` text DEFAULT NULL,
  `content` text DEFAULT NULL,
  `feature_title` varchar(255) DEFAULT NULL,
  `meta_title` varchar(255) DEFAULT NULL,
  `meta_description` text DEFAULT NULL,
  `subtitle` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `services`
--

INSERT INTO `services` (`id`, `title`, `description`, `icon_url`, `image_url`, `sort_order`, `is_active`, `created_at`, `slug`, `hero_title`, `hero_subtitle`, `content`, `feature_title`, `meta_title`, `meta_description`, `subtitle`) VALUES
(1, 'Consultant Network', 'A consultant network is a collaborative ecosystem of independent consultants and consulting firms that come together to provide specialized expertise, share resources, and enhance service offerings across various industries. This network can take many forms, including formal partnerships, informal alliances, or online platforms where consultants can connect, collaborate, and share knowledge.', '/uploads/services/1771422023972-430437789.webp', '/uploads/services/1771422023973-942996052.png', 1, 1, '2026-02-11 06:09:31', 'consultant-network', NULL, NULL, NULL, NULL, 'A consultant network is a collaborative ecosystem of independent consultants and consulting firms that come together to provide specialized expertise, share resources, and enhance service offerings across various industries. This network can take many for', 'India’s largest active network of 750+ education consultants from 19 years', 'India’s largest active network of 750+ education consultants'),
(2, 'End-to-End Admission', 'In the competitive and fast-paced world of higher education, institutions are increasingly looking for ways to optimize their operations, reduce administrative burdens, and improve service delivery. Admissions & Business Process Outsourcing (BPO) Management offers universities and colleges an efficient way to manage essential tasks, particularly in admissions, while allowing them to focus on their core strategic goals. By outsourcing administrative processes, institutions can reduce costs, enhance operational efficiency, and ultimately improve the overall student experience.', '/uploads/services/1771434479665-1775443.webp', '/uploads/services/1771434443860-319404180.png', 2, 1, '2026-02-11 07:09:48', 'end-to-end-admission', NULL, NULL, NULL, NULL, 'End-to-End Admission', 'In the competitive and fast-paced world of higher education, institutions are increasingly looking for ways to optimize their operations, reduce administrative burdens, and improve service delivery. Admissions & Business Process Outsourcing (BPO) Management offers universities and colleges an efficient way to manage essential tasks, particularly in admissions, while allowing them to focus on their core strategic goals. By outsourcing administrative processes, institutions can reduce costs, enhance operational efficiency, and ultimately improve the overall student experience.', 'Admissions through integrated marketing, call centers, and network.'),
(3, 'Publishing & Printing', 'Welcome to our Publications Hub, where we bring you insightful and impactful content designed to inform, inspire, and innovate. Our diverse range of publications spans [list the areas/topics], reflecting our commitment to excellence and thought leadership.', '/uploads/services/1771440087006-495151416.webp', '/uploads/services/1771440087006-958003347.png', 3, 1, '2026-02-11 11:04:25', 'publishing-printing', NULL, NULL, NULL, NULL, 'Publishing & Printing', 'Welcome to our Publications Hub, where we bring you insightful and impactful content designed to inform, inspire, and innovate. Our diverse range of publications spans [list the areas/topics], reflecting our commitment to excellence and thought leadership.', 'Universities publishing and book printing services'),
(4, 'ERP & CRM Solutions', 'Customized ERP and CRM solutions for institution’s', NULL, '/uploads/services/1771000883974-859678142.webp', 4, 1, '2026-02-11 11:04:46', 'erp-crm-solutions', NULL, NULL, NULL, NULL, '', '', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `service_banners`
--

CREATE TABLE `service_banners` (
  `id` int(11) NOT NULL,
  `service_id` int(11) NOT NULL,
  `image_url` varchar(255) NOT NULL,
  `sort_order` int(11) DEFAULT 1,
  `is_active` tinyint(1) DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `service_banners`
--

INSERT INTO `service_banners` (`id`, `service_id`, `image_url`, `sort_order`, `is_active`, `created_at`) VALUES
(2, 1, '/uploads/service-banners/1771396048494-674797385.png', 1, 1, '2026-02-18 06:27:28'),
(3, 2, '/uploads/service-banners/1771439994397-7996694.jpg', 1, 1, '2026-02-18 18:39:54'),
(4, 3, '/uploads/service-banners/1771440128244-987908657.jpg', 1, 1, '2026-02-18 18:42:08');

-- --------------------------------------------------------

--
-- Table structure for table `service_faqs`
--

CREATE TABLE `service_faqs` (
  `id` int(11) NOT NULL,
  `service_id` int(11) NOT NULL,
  `question` varchar(255) DEFAULT NULL,
  `answer` text DEFAULT NULL,
  `sort_order` int(11) DEFAULT 1,
  `is_active` tinyint(1) DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `service_features`
--

CREATE TABLE `service_features` (
  `id` int(11) NOT NULL,
  `service_id` int(11) DEFAULT NULL,
  `title` varchar(255) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `icon_url` varchar(255) DEFAULT NULL,
  `sort_order` int(11) DEFAULT 1,
  `is_active` tinyint(1) DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `service_features`
--

INSERT INTO `service_features` (`id`, `service_id`, `title`, `description`, `icon_url`, `sort_order`, `is_active`) VALUES
(1, 1, 'fwefwef', 'wefwefw', '/uploads/service-features/1771403982169-983097789.webp', 1, 1),
(2, 1, '', '', NULL, 1, 1),
(4, 1, 'Knowledge Sharing', 'Knowledge Sharing', NULL, 1, 1),
(5, 1, 'Access to Resources', 'Access to Resources', NULL, 1, 1),
(6, 1, 'Client Referrals', 'Client Referrals', NULL, 1, 1),
(7, 4, 'ERP & CRM Solutions', 'We’re focused on changing the way people do work. Do you want in on the action?', NULL, 1, 1),
(8, 4, 'Enterprise Resource Planning', 'An ERP system provides a holistic view of business operations by automating tasks, reducing manual work, and ensuring that information flows seamlessly between departments. For example, a company can track the status of inventory, manage payroll, process customer orders, and monitor financials all within a single platform.\n\nERP (Enterprise Resource Planning) is a type of software that organizations use to manage and integrate the essential parts of their business operations. It centralizes data from different departments like finance, human resources, supply chain, manufacturing, sales, and customer service into one unified system. This allows businesses to streamline processes, improve efficiency, and make informed, real-time decisions based on accurate data.', NULL, 1, 1),
(9, 4, 'Customer Relationship Management', 'CRM (Customer Relationship Management) is a technology and strategy that organizations use to manage interactions and relationships with current and potential customers. The primary goal of CRM systems is to improve business relationships, enhance customer satisfaction, and drive sales growth.\n\nCRM systems are essential tools for businesses looking to enhance their customer relationships, streamline processes, and drive growth. By leveraging CRM technology, organizations can better understand their customers, anticipate their needs, and deliver exceptional experiences that lead to long-term success.', NULL, 1, 1),
(12, 3, 'Textbooks', '', '/uploads/service-features/1771440194852-43827349.webp', 1, 1),
(13, 3, 'Brochures', '', '/uploads/service-features/1771440214653-425384389.webp', 2, 1),
(14, 3, 'Banners', '', '/uploads/service-features/1771440230389-111840425.webp', 3, 1);

-- --------------------------------------------------------

--
-- Table structure for table `service_parts`
--

CREATE TABLE `service_parts` (
  `id` int(11) NOT NULL,
  `service_id` int(11) NOT NULL,
  `heading` varchar(255) DEFAULT NULL,
  `content` text DEFAULT NULL,
  `image_url` varchar(255) DEFAULT NULL,
  `sort_order` int(11) DEFAULT 1,
  `is_active` tinyint(1) DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `service_parts`
--

INSERT INTO `service_parts` (`id`, `service_id`, `heading`, `content`, `image_url`, `sort_order`, `is_active`) VALUES
(1, 1, 'Streamlined Admissions Process', 'The admissions process is often complex, involving multiple stages such as application management, document verification, interview scheduling, and communication with prospective students. Our BPO services streamline this process by handling all operational tasks. This includes managing online applications, automating the review process, and facilitating document submission. By outsourcing these activities, universities can accelerate the admissions process, reduce processing times, and improve communication with applicants, leading to higher satisfaction and conversion rates.', '/uploads/service-parts/1771439619755-749951506.png', 1, 1),
(2, 1, 'Cost Reduction', 'One of the primary advantages of BPO management is cost efficiency. By outsourcing administrative tasks, institutions can reduce the need for large in-house teams and cut down on overhead costs. This allows universities to allocate more resources to strategic initiatives, such as improving academic programs, expanding research opportunities, or enhancing student services, without being bogged down by routine administrative work.', '/uploads/service-parts/1771439651583-985595090.png', 1, 1),
(3, 2, 'Streamlined Admissions Process', 'The admissions process is often complex, involving multiple stages such as application management, document verification, interview scheduling, and communication with prospective students. Our BPO services streamline this process by handling all operational tasks. This includes managing online applications, automating the review process, and facilitating document submission. By outsourcing these activities, universities can accelerate the admissions process, reduce processing times, and improve communication with applicants, leading to higher satisfaction and conversion rates.', '/uploads/service-parts/1771439820229-493816301.png', 1, 1),
(4, 2, 'Cost Reduction', 'One of the primary advantages of BPO management is cost efficiency. By outsourcing administrative tasks, institutions can reduce the need for large in-house teams and cut down on overhead costs. This allows universities to allocate more resources to strategic initiatives, such as improving academic programs, expanding research opportunities, or enhancing student services, without being bogged down by routine administrative work.', '/uploads/service-parts/1771439846302-363642501.png', 1, 1),
(5, 3, 'About Our Publications', 'Welcome to Our Publucations, a place where stories come to life and ideas take flight. Established with the mission of nurturing creativity and promoting knowledge, we are committed to delivering a diverse range of high-quality books across multiple genres. From captivating fiction to insightful non-fiction, academic research to self-help guides, our publications are crafted to inspire, educate, and entertain readers of all ages.\r\n\r\nAt Our Publications, we believe in the transformative power of books. Our journey began with a passion for storytelling and a desire to bring new voices and fresh perspectives into the literary world. Over the years, we have collaborated with emerging authors, seasoned writers, and subject-matter experts to create a wide array of publications that resonate with readers around the globe.', '/uploads/service-parts/1771440160634-516477651.png', 1, 1);

-- --------------------------------------------------------

--
-- Table structure for table `service_sections`
--

CREATE TABLE `service_sections` (
  `id` int(11) NOT NULL,
  `service_id` int(11) NOT NULL,
  `section_type` varchar(50) DEFAULT NULL,
  `title` varchar(255) DEFAULT NULL,
  `subtitle` varchar(255) DEFAULT NULL,
  `content` text DEFAULT NULL,
  `image_url` varchar(255) DEFAULT NULL,
  `sort_order` int(11) DEFAULT 1,
  `is_active` tinyint(4) DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `service_sections`
--

INSERT INTO `service_sections` (`id`, `service_id`, `section_type`, `title`, `subtitle`, `content`, `image_url`, `sort_order`, `is_active`, `created_at`) VALUES
(3, 4, NULL, NULL, NULL, NULL, NULL, 1, 1, '2026-02-13 19:12:19'),
(4, 4, NULL, NULL, NULL, NULL, NULL, 1, 1, '2026-02-13 19:14:14'),
(5, 4, NULL, NULL, NULL, NULL, NULL, 1, 1, '2026-02-13 19:14:50'),
(6, 4, NULL, NULL, NULL, NULL, NULL, 1, 1, '2026-02-13 19:15:30'),
(7, 4, NULL, NULL, NULL, NULL, NULL, 1, 1, '2026-02-13 19:16:01'),
(8, 4, NULL, NULL, NULL, NULL, NULL, 1, 1, '2026-02-13 19:16:42'),
(9, 4, NULL, NULL, NULL, NULL, NULL, 1, 1, '2026-02-13 19:16:42'),
(10, 4, NULL, NULL, NULL, NULL, NULL, 1, 1, '2026-02-13 19:17:40'),
(13, 1, NULL, NULL, NULL, NULL, NULL, 1, 1, '2026-02-18 17:29:46');

-- --------------------------------------------------------

--
-- Table structure for table `settings`
--

CREATE TABLE `settings` (
  `id` int(11) NOT NULL,
  `setting_key` varchar(100) DEFAULT NULL,
  `setting_value` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `site_settings`
--

CREATE TABLE `site_settings` (
  `id` int(11) NOT NULL,
  `setting_key` varchar(100) DEFAULT NULL,
  `setting_value` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `testimonials`
--

CREATE TABLE `testimonials` (
  `id` int(11) NOT NULL,
  `name` varchar(150) DEFAULT NULL,
  `sort_order` int(11) DEFAULT 1,
  `message` text DEFAULT NULL,
  `designation` varchar(150) DEFAULT NULL,
  `organization` varchar(150) DEFAULT NULL,
  `is_active` tinyint(4) DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `testimonials`
--

INSERT INTO `testimonials` (`id`, `name`, `sort_order`, `message`, `designation`, `organization`, `is_active`, `created_at`) VALUES
(1, 'Jashoda Srivastava', 1, 'Rajiv and his team of college consultants made the whole admission experience easier and more efficient, from selecting the correct program to planning for the interview. They helped me provide the admissions panel with an accurate and compelling story that made all the difference.', 'Class of 2024', 'New York University', 1, '2026-02-11 13:09:13'),
(2, 'Karthikeya Gautam', 2, '\nI\'m very lucky that I found LilacBuds and their team of college consultants, who supported me extensively with my applications. The advice on which college to choose and the way my profile was shaped was fantastic. I have been admitted to two wonderful universities, and the credit goes unquestionably to Admitas (now LilacBuds).', 'Class of 2024', 'McGill University', 1, '2026-02-11 13:21:19');

-- --------------------------------------------------------

--
-- Table structure for table `testimonials_page_content`
--

CREATE TABLE `testimonials_page_content` (
  `id` int(11) NOT NULL,
  `hero_title` varchar(255) DEFAULT NULL,
  `hero_subtitle` text DEFAULT NULL,
  `hero_image_url` varchar(255) DEFAULT NULL,
  `about_title` varchar(255) DEFAULT NULL,
  `about_description` text DEFAULT NULL,
  `about_image_url` varchar(255) DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `testimonials_page_content`
--

INSERT INTO `testimonials_page_content` (`id`, `hero_title`, `hero_subtitle`, `hero_image_url`, `about_title`, `about_description`, `about_image_url`, `is_active`, `created_at`) VALUES
(1, 'Testimonial', '', '/uploads/testimonials-page/1771491296427-testimonial.jpg', 'What Our Customers Think of Us', 'We are honored to work with a great group of clients and we understand the value of earning a testimonial these days. We have shared some here and invite you to read more on LinkedIn.\r\n\r\nOur clients are happy to share their experience working with us. If you want to hear more, let us know and we will arrange for a client reference call.', '/uploads/testimonials-page/1771491296428-Untitled_design-removebg-preview.png', 1, '2026-02-19 08:54:56');

-- --------------------------------------------------------

--
-- Table structure for table `why_choose_us`
--

CREATE TABLE `why_choose_us` (
  `id` int(11) NOT NULL,
  `heading` varchar(255) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `offerings_title` varchar(255) DEFAULT NULL,
  `cta_text` varchar(100) DEFAULT NULL,
  `cta_link` varchar(255) DEFAULT NULL,
  `image_url` varchar(255) DEFAULT NULL,
  `sort_order` int(11) DEFAULT 1,
  `is_active` tinyint(4) DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `why_choose_us`
--

INSERT INTO `why_choose_us` (`id`, `heading`, `description`, `offerings_title`, `cta_text`, `cta_link`, `image_url`, `sort_order`, `is_active`, `created_at`, `updated_at`) VALUES
(1, 'Why Choose Us', 'At G Educonnect, we don’t just offer services—we deliver results that make a measurable impact. Here’s what makes us the preferred partner for universities and education consultants:', 'Offerings', 'Know More', 'why-choose-us', '/uploads/why/1771073282437.png', 1, 1, '2026-02-14 12:45:19', '2026-02-14 12:48:02');

-- --------------------------------------------------------

--
-- Table structure for table `why_choose_us_points`
--

CREATE TABLE `why_choose_us_points` (
  `id` int(11) NOT NULL,
  `section_id` int(11) DEFAULT NULL,
  `point` text DEFAULT NULL,
  `sort_order` int(11) DEFAULT 1,
  `icon_class` varchar(255) DEFAULT NULL,
  `image_url` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `why_choose_us_points`
--

INSERT INTO `why_choose_us_points` (`id`, `section_id`, `point`, `sort_order`, `icon_class`, `image_url`) VALUES
(5, 1, '750+ education consultants across India', 1, 'fa-solid fa-check', NULL),
(6, 1, 'End-to-end admissions support: marketing to call center', 2, NULL, NULL),
(7, 1, 'Trusted by 25+ universities for growth & operations', 3, NULL, NULL),
(8, 1, 'Backed by Global Education since 2007', 4, NULL, NULL);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `about_us`
--
ALTER TABLE `about_us`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `admins`
--
ALTER TABLE `admins`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indexes for table `blogs`
--
ALTER TABLE `blogs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `slug` (`slug`);

--
-- Indexes for table `career_faqs`
--
ALTER TABLE `career_faqs`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `career_jobs`
--
ALTER TABLE `career_jobs`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `career_page`
--
ALTER TABLE `career_page`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `clients`
--
ALTER TABLE `clients`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `clients_page`
--
ALTER TABLE `clients_page`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `clients_page_content`
--
ALTER TABLE `clients_page_content`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `email_logs`
--
ALTER TABLE `email_logs`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `enquiries`
--
ALTER TABLE `enquiries`
  ADD PRIMARY KEY (`id`),
  ADD KEY `assigned_to` (`assigned_to`);

--
-- Indexes for table `faqs`
--
ALTER TABLE `faqs`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `gallery`
--
ALTER TABLE `gallery`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `home_about`
--
ALTER TABLE `home_about`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `home_hero`
--
ALTER TABLE `home_hero`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `home_hero_images`
--
ALTER TABLE `home_hero_images`
  ADD PRIMARY KEY (`id`),
  ADD KEY `hero_id` (`hero_id`);

--
-- Indexes for table `home_highlights`
--
ALTER TABLE `home_highlights`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `job_applications`
--
ALTER TABLE `job_applications`
  ADD PRIMARY KEY (`id`),
  ADD KEY `job_id` (`job_id`);

--
-- Indexes for table `login_logs`
--
ALTER TABLE `login_logs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `admin_id` (`admin_id`);

--
-- Indexes for table `services`
--
ALTER TABLE `services`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `slug` (`slug`);

--
-- Indexes for table `service_banners`
--
ALTER TABLE `service_banners`
  ADD PRIMARY KEY (`id`),
  ADD KEY `service_id` (`service_id`);

--
-- Indexes for table `service_faqs`
--
ALTER TABLE `service_faqs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `service_id` (`service_id`);

--
-- Indexes for table `service_features`
--
ALTER TABLE `service_features`
  ADD PRIMARY KEY (`id`),
  ADD KEY `service_id` (`service_id`);

--
-- Indexes for table `service_parts`
--
ALTER TABLE `service_parts`
  ADD PRIMARY KEY (`id`),
  ADD KEY `service_id` (`service_id`);

--
-- Indexes for table `service_sections`
--
ALTER TABLE `service_sections`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `settings`
--
ALTER TABLE `settings`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `setting_key` (`setting_key`);

--
-- Indexes for table `site_settings`
--
ALTER TABLE `site_settings`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `setting_key` (`setting_key`);

--
-- Indexes for table `testimonials`
--
ALTER TABLE `testimonials`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `testimonials_page_content`
--
ALTER TABLE `testimonials_page_content`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `why_choose_us`
--
ALTER TABLE `why_choose_us`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `why_choose_us_points`
--
ALTER TABLE `why_choose_us_points`
  ADD PRIMARY KEY (`id`),
  ADD KEY `section_id` (`section_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `about_us`
--
ALTER TABLE `about_us`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `admins`
--
ALTER TABLE `admins`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `blogs`
--
ALTER TABLE `blogs`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `career_faqs`
--
ALTER TABLE `career_faqs`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `career_jobs`
--
ALTER TABLE `career_jobs`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `career_page`
--
ALTER TABLE `career_page`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `clients`
--
ALTER TABLE `clients`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=19;

--
-- AUTO_INCREMENT for table `clients_page`
--
ALTER TABLE `clients_page`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `clients_page_content`
--
ALTER TABLE `clients_page_content`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `email_logs`
--
ALTER TABLE `email_logs`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `enquiries`
--
ALTER TABLE `enquiries`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `faqs`
--
ALTER TABLE `faqs`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `gallery`
--
ALTER TABLE `gallery`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `home_hero`
--
ALTER TABLE `home_hero`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `home_hero_images`
--
ALTER TABLE `home_hero_images`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `home_highlights`
--
ALTER TABLE `home_highlights`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `job_applications`
--
ALTER TABLE `job_applications`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `login_logs`
--
ALTER TABLE `login_logs`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `services`
--
ALTER TABLE `services`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `service_banners`
--
ALTER TABLE `service_banners`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `service_faqs`
--
ALTER TABLE `service_faqs`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `service_features`
--
ALTER TABLE `service_features`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- AUTO_INCREMENT for table `service_parts`
--
ALTER TABLE `service_parts`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `service_sections`
--
ALTER TABLE `service_sections`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;

--
-- AUTO_INCREMENT for table `settings`
--
ALTER TABLE `settings`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `site_settings`
--
ALTER TABLE `site_settings`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `testimonials`
--
ALTER TABLE `testimonials`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `testimonials_page_content`
--
ALTER TABLE `testimonials_page_content`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `why_choose_us`
--
ALTER TABLE `why_choose_us`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `why_choose_us_points`
--
ALTER TABLE `why_choose_us_points`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `enquiries`
--
ALTER TABLE `enquiries`
  ADD CONSTRAINT `enquiries_ibfk_1` FOREIGN KEY (`assigned_to`) REFERENCES `admins` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `home_hero_images`
--
ALTER TABLE `home_hero_images`
  ADD CONSTRAINT `home_hero_images_ibfk_1` FOREIGN KEY (`hero_id`) REFERENCES `home_hero` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `job_applications`
--
ALTER TABLE `job_applications`
  ADD CONSTRAINT `job_applications_ibfk_1` FOREIGN KEY (`job_id`) REFERENCES `career_jobs` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `login_logs`
--
ALTER TABLE `login_logs`
  ADD CONSTRAINT `login_logs_ibfk_1` FOREIGN KEY (`admin_id`) REFERENCES `admins` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `service_banners`
--
ALTER TABLE `service_banners`
  ADD CONSTRAINT `service_banners_ibfk_1` FOREIGN KEY (`service_id`) REFERENCES `services` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `service_faqs`
--
ALTER TABLE `service_faqs`
  ADD CONSTRAINT `service_faqs_ibfk_1` FOREIGN KEY (`service_id`) REFERENCES `services` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `service_features`
--
ALTER TABLE `service_features`
  ADD CONSTRAINT `service_features_ibfk_1` FOREIGN KEY (`service_id`) REFERENCES `services` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `service_parts`
--
ALTER TABLE `service_parts`
  ADD CONSTRAINT `service_parts_ibfk_1` FOREIGN KEY (`service_id`) REFERENCES `services` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `why_choose_us_points`
--
ALTER TABLE `why_choose_us_points`
  ADD CONSTRAINT `why_choose_us_points_ibfk_1` FOREIGN KEY (`section_id`) REFERENCES `why_choose_us` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
