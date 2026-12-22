-- CareerGuide TN MySQL Schema
CREATE DATABASE IF NOT EXISTS careerguide_tn
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE careerguide_tn;

CREATE TABLE IF NOT EXISTS admins (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(60) NOT NULL UNIQUE,
  email VARCHAR(120) NOT NULL UNIQUE,
  full_name VARCHAR(120) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS students (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  twelfth_group VARCHAR(100) NOT NULL,
  career_interest VARCHAR(150) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_students_group (twelfth_group),
  INDEX idx_students_interest (career_interest)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS courses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(160) NOT NULL,
  code VARCHAR(30) NOT NULL UNIQUE,
  category VARCHAR(80) NOT NULL,
  degree_type VARCHAR(40) NOT NULL,
  duration VARCHAR(50) NOT NULL,
  eligible_groups VARCHAR(255) NOT NULL,
  interests VARCHAR(255) NOT NULL,
  avg_salary VARCHAR(60) DEFAULT '₹3 - 8 LPA',
  career_opportunities TEXT NOT NULL,
  top_tn_colleges TEXT,
  description TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_courses_category (category),
  INDEX idx_courses_name (name)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS recommendations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  session_id VARCHAR(36) NOT NULL,
  student_id INT NULL,
  student_name VARCHAR(120) NOT NULL,
  student_email VARCHAR(150) NOT NULL,
  course_id INT NOT NULL,
  twelfth_group VARCHAR(100) NOT NULL,
  career_interest VARCHAR(150) NOT NULL,
  match_score INT NOT NULL,
  reason VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_rec_student (student_id),
  INDEX idx_rec_session (session_id),
  CONSTRAINT fk_rec_student FOREIGN KEY (student_id)
    REFERENCES students(id) ON DELETE CASCADE,
  CONSTRAINT fk_rec_course FOREIGN KEY (course_id)
    REFERENCES courses(id) ON DELETE CASCADE
) ENGINE=InnoDB;
