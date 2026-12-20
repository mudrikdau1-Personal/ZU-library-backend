-- MySQL dump 10.13  Distrib 8.0.46, for Win64 (x86_64)
--
-- Host: 127.0.0.1    Database: zulib
-- ------------------------------------------------------
-- Server version	8.0.45

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `admin_settings`
--

DROP TABLE IF EXISTS `admin_settings`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `admin_settings` (
  `admin_id` int unsigned NOT NULL,
  `notif_messages` tinyint(1) NOT NULL DEFAULT '1',
  `notif_books` tinyint(1) NOT NULL DEFAULT '1',
  `notif_weekly` tinyint(1) NOT NULL DEFAULT '0',
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`admin_id`),
  CONSTRAINT `fk_admin_settings_admin` FOREIGN KEY (`admin_id`) REFERENCES `admins` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `admin_settings`
--

LOCK TABLES `admin_settings` WRITE;
/*!40000 ALTER TABLE `admin_settings` DISABLE KEYS */;
/*!40000 ALTER TABLE `admin_settings` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `admins`
--

DROP TABLE IF EXISTS `admins`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `admins` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `email` varchar(190) COLLATE utf8mb4_unicode_ci NOT NULL,
  `password_hash` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Library Admin',
  `role` varchar(32) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'admin',
  `avatar` mediumtext COLLATE utf8mb4_unicode_ci,
  `settings` text COLLATE utf8mb4_unicode_ci,
  `token_version` int unsigned NOT NULL DEFAULT '0',
  `last_logout_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_admins_email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `admins`
--

LOCK TABLES `admins` WRITE;
/*!40000 ALTER TABLE `admins` DISABLE KEYS */;
INSERT INTO `admins` VALUES (1,'mudrikdau1@gmail.com','$2a$10$ceRo8xWdwJFq2AckVyj95e3RXx/DJyDteSPJGzKoViruOAiB6O5FW','Mudrik Dau','admin','data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+ip1sAAAAASUVORK5CYII=','{\"notifMessages\":true,\"notifBooks\":true,\"notifWeekly\":true}',1,'2026-12-17 15:19:02','2026-12-15 17:03:58','2026-12-17 15:19:02');
/*!40000 ALTER TABLE `admins` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `books`
--

DROP TABLE IF EXISTS `books`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `books` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `code` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL,
  `title` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `author` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `category_slug` varchar(80) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `publisher` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `year` smallint DEFAULT NULL,
  `isbn` varchar(40) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `pages` int unsigned DEFAULT NULL,
  `edition` varchar(60) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `editor` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `language` varchar(60) COLLATE utf8mb4_unicode_ci DEFAULT 'English',
  `total_copies` int unsigned NOT NULL DEFAULT '1',
  `available_copies` int unsigned NOT NULL DEFAULT '1',
  `summary` text COLLATE utf8mb4_unicode_ci,
  `keywords` json DEFAULT NULL,
  `subjects` json DEFAULT NULL,
  `cover` mediumtext COLLATE utf8mb4_unicode_ci,
  `file_url` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `file_public_id` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_books_code` (`code`),
  KEY `idx_books_category` (`category_slug`),
  KEY `idx_books_title` (`title`),
  CONSTRAINT `fk_books_category` FOREIGN KEY (`category_slug`) REFERENCES `categories` (`slug`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `books`
--

LOCK TABLES `books` WRITE;
/*!40000 ALTER TABLE `books` DISABLE KEYS */;
INSERT INTO `books` VALUES (2,'BK-001','Photosynthesis: A Comprehensive Study','Dr. Fatma Ali','natural-sciences','Oxford University Press',2019,'978-0198821234',240,'2nd','A. Suleiman','English',3,2,'A concise introduction to the principles of photosynthesis in plants.','[\"photosynthesis\", \"plants\", \"biology\"]','[\"Botany\", \"Plant Science\"]',NULL,NULL,NULL,'2026-12-17 09:04:22','2026-12-17 09:04:22'),(3,'BK-002','Principles of Contract Law','Prof. Hassan Mwinyi','law','Cambridge University Press',2021,'978-1108471234',420,'3rd','J. Mwinyi','English',5,3,'A comprehensive guide to contract law in common-law jurisdictions.','[\"contract\", \"law\", \"obligations\"]','[\"Law\", \"Commercial Law\"]',NULL,NULL,NULL,'2026-12-17 09:04:22','2026-12-17 09:04:22'),(4,'BK-003','Photosynthesis: A Comprehensive Study','Dr. Fatma Ali','natural-sciences','Oxford University Press',2019,'978-0198821234',240,'2nd','A. Suleiman','English',3,3,'A concise introduction to photosynthesis.','[\"photosynthesis\", \"plants\", \"biology\"]','[\"Botany\", \"Plant Science\"]','https://res.cloudinary.com/tfv17vy9/image/upload/v1797498324/zulib/covers/cydkf6kxdgmci89ksall.jpg','https://res.cloudinary.com/tfv17vy9/raw/upload/v1797498327/zulib/books/bk6u09epbuqoqafatck3','zulib/books/bk6u09epbuqoqafatck3','2026-12-17 09:05:24','2026-12-17 09:05:24');
/*!40000 ALTER TABLE `books` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `categories`
--

DROP TABLE IF EXISTS `categories`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `categories` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `slug` varchar(80) COLLATE utf8mb4_unicode_ci NOT NULL,
  `label_en` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL,
  `label_sw` varchar(120) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `icon` varchar(60) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_categories_slug` (`slug`)
) ENGINE=InnoDB AUTO_INCREMENT=65 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `categories`
--

LOCK TABLES `categories` WRITE;
/*!40000 ALTER TABLE `categories` DISABLE KEYS */;
INSERT INTO `categories` VALUES (1,'law','Law','Sheria','scale','2026-12-17 09:04:22'),(2,'business','Business','Biashara','briefcase','2026-12-17 09:04:22'),(3,'education','Education','Elimu','graduation-cap','2026-12-17 09:04:22'),(4,'computer-science','Computer Science','Sayansi ya Kompyuta','cpu','2026-12-17 09:04:22'),(5,'health','Health Sciences','Sayansi ya Afya','heart-pulse','2026-12-17 09:04:22'),(6,'agriculture','Agriculture','Kilimo','leaf','2026-12-17 09:04:22'),(7,'literature','Literature','Fasihi','feather','2026-12-17 09:04:22'),(8,'mathematics','Mathematics','Hisabati','sigma','2026-12-17 09:04:22'),(9,'social-sciences','Social Sciences','Sayansi ya Jamii','users','2026-12-17 09:04:22'),(10,'natural-sciences','Natural Sciences','Sayansi Asilia','leaf','2026-12-17 09:04:22'),(11,'engineering','Engineering','Uhandisi','wrench','2026-12-17 09:04:22'),(12,'history','History','Historia','landmark','2026-12-17 09:04:22'),(13,'philosophy','Philosophy','Falsafa','feather','2026-12-17 09:04:22'),(14,'religion','Religion','Dini','flag','2026-12-17 09:04:22'),(15,'environment','Environment','Mazingira','trees','2026-12-17 09:04:22'),(16,'library','Library Science','Sayansi ya Maktaba','library','2026-12-17 09:04:22');
/*!40000 ALTER TABLE `categories` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `members`
--

DROP TABLE IF EXISTS `members`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `members` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `code` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL,
  `full_name` varchar(190) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(190) COLLATE utf8mb4_unicode_ci NOT NULL,
  `phone` varchar(40) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `department` varchar(120) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `year_of_study` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `student_id` varchar(60) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `status` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'active',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_members_code` (`code`),
  UNIQUE KEY `uq_members_email` (`email`),
  KEY `idx_members_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `members`
--

LOCK TABLES `members` WRITE;
/*!40000 ALTER TABLE `members` DISABLE KEYS */;
/*!40000 ALTER TABLE `members` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `messages`
--

DROP TABLE IF EXISTS `messages`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `messages` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(190) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(190) COLLATE utf8mb4_unicode_ci NOT NULL,
  `subject` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `body` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `is_read` tinyint(1) NOT NULL DEFAULT '0',
  `read_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_messages_read` (`is_read`),
  KEY `idx_messages_created` (`created_at`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `messages`
--

LOCK TABLES `messages` WRITE;
/*!40000 ALTER TABLE `messages` DISABLE KEYS */;
INSERT INTO `messages` VALUES (2,'Juma Bakari','juma.bakari@example.com','AI Study Assistant question','Can I upload a PDF directly to the assistant?',1,'2026-12-17 12:23:47','2026-12-17 12:15:42'),(3,'Dr. Fatma Ali','fatma.ali@zu.ac.tz','Adding three new titles to the catalogue','Dear library team,\n\nPlease add the three new titles I submitted last week to the catalogue.\n\nBest regards,\nDr. Fatma',1,'2026-12-17 12:23:47','2026-12-17 12:15:51'),(4,'Test User','mudrikdau@gmail.com','Testing the email notification','This is a test message — you should receive an email notification.',0,NULL,'2026-12-19 19:55:41'),(5,'Test User','mudrikdau@gmail.com','Testing the email notification','This is a test message — you should receive an email notification.',0,NULL,'2026-12-19 20:32:32'),(6,'Test User','mudrikdau@gmail.com','Testing the email notification','This is a test message — you should receive an email notification.',0,NULL,'2026-12-19 20:32:34');
/*!40000 ALTER TABLE `messages` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `schema_migrations`
--

DROP TABLE IF EXISTS `schema_migrations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `schema_migrations` (
  `name` varchar(200) COLLATE utf8mb4_unicode_ci NOT NULL,
  `applied_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `schema_migrations`
--

LOCK TABLES `schema_migrations` WRITE;
/*!40000 ALTER TABLE `schema_migrations` DISABLE KEYS */;
INSERT INTO `schema_migrations` VALUES ('001_init.sql','2026-12-15 21:30:24'),('002_settings.sql','2026-12-15 21:30:24'),('003_books_files.sql','2026-12-17 09:03:44'),('004_messages_read_at.sql','2026-12-17 12:12:02'),('005_admin_last_logout.sql','2026-12-17 15:13:34'),('006_members.sql','2026-12-19 02:50:31');
/*!40000 ALTER TABLE `schema_migrations` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-19 23:53:13
