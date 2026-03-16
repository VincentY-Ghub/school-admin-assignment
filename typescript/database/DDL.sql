-- MySQL dump 10.13  Distrib 8.4.8, for Linux (x86_64)
--
-- Host: localhost    Database: school-administration-system
-- ------------------------------------------------------
-- Server version	8.4.8

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `ClassTeacherSubjectStudentJunctionTable`
--

DROP TABLE IF EXISTS `ClassTeacherSubjectStudentJunctionTable`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `ClassTeacherSubjectStudentJunctionTable` (
  `classTeacherSubjectJunctionID` int NOT NULL AUTO_INCREMENT,
  `classCode` varchar(50) NOT NULL,
  `subjectCode` varchar(50) NOT NULL,
  `teacherEmail` varchar(100) NOT NULL,
  `studentEmail` varchar(100) NOT NULL,
  `toDelete` int NOT NULL,
  PRIMARY KEY (`classTeacherSubjectJunctionID`),
  UNIQUE KEY `classCode` (`classCode`,`subjectCode`,`teacherEmail`,`studentEmail`),
  KEY `fk_subjects` (`subjectCode`),
  KEY `fk_teachers` (`teacherEmail`),
  KEY `fk_students` (`studentEmail`),
  KEY `fk_classes` (`classCode`) USING BTREE,
  CONSTRAINT `fk_classes` FOREIGN KEY (`classCode`) REFERENCES `Classes` (`classCode`),
  CONSTRAINT `fk_students` FOREIGN KEY (`studentEmail`) REFERENCES `Students` (`studentEmail`),
  CONSTRAINT `fk_subjects` FOREIGN KEY (`subjectCode`) REFERENCES `Subjects` (`subjectCode`),
  CONSTRAINT `fk_teachers` FOREIGN KEY (`teacherEmail`) REFERENCES `Teachers` (`teacherEmail`)
) ENGINE=InnoDB AUTO_INCREMENT=32 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `Classes`
--

DROP TABLE IF EXISTS `Classes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `Classes` (
  `classID` int NOT NULL AUTO_INCREMENT,
  `classCode` varchar(255) NOT NULL,
  `className` varchar(255) NOT NULL,
  PRIMARY KEY (`classID`),
  UNIQUE KEY `classCode` (`classCode`)
) ENGINE=InnoDB AUTO_INCREMENT=47 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `Students`
--

DROP TABLE IF EXISTS `Students`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `Students` (
  `studentID` int NOT NULL AUTO_INCREMENT,
  `studentName` varchar(255) NOT NULL,
  `studentEmail` varchar(255) NOT NULL,
  PRIMARY KEY (`studentID`),
  UNIQUE KEY `studentEmail` (`studentEmail`)
) ENGINE=InnoDB AUTO_INCREMENT=201 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `Subjects`
--

DROP TABLE IF EXISTS `Subjects`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `Subjects` (
  `subjectID` int NOT NULL AUTO_INCREMENT,
  `subjectCode` varchar(255) NOT NULL,
  `subjectName` varchar(255) NOT NULL,
  PRIMARY KEY (`subjectID`),
  UNIQUE KEY `subjectCode` (`subjectCode`)
) ENGINE=InnoDB AUTO_INCREMENT=47 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `TeacherSubjectJunctionTable`
--

DROP TABLE IF EXISTS `TeacherSubjectJunctionTable`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `TeacherSubjectJunctionTable` (
  `teacherSubjectsJunctionID` int NOT NULL AUTO_INCREMENT,
  `teacherID` int NOT NULL,
  `subjectID` int NOT NULL,
  PRIMARY KEY (`teacherSubjectsJunctionID`),
  KEY `fk_subjects2` (`subjectID`),
  KEY `fk_teachers2` (`teacherID`),
  CONSTRAINT `fk_subjects2` FOREIGN KEY (`subjectID`) REFERENCES `Subjects` (`subjectID`),
  CONSTRAINT `fk_teachers2` FOREIGN KEY (`teacherID`) REFERENCES `Teachers` (`teacherID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `Teachers`
--

DROP TABLE IF EXISTS `Teachers`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `Teachers` (
  `teacherID` int NOT NULL AUTO_INCREMENT,
  `teacherName` varchar(255) NOT NULL,
  `teacherEmail` varchar(255) NOT NULL,
  PRIMARY KEY (`teacherID`),
  UNIQUE KEY `teacherEmail` (`teacherEmail`)
) ENGINE=InnoDB AUTO_INCREMENT=143 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-03-16  8:28:36
