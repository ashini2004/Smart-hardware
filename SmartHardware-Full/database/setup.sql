-- ============================================
-- Smart Hardware Inventory - Database Setup
-- Database: smarthd
-- Run this in SQL Server Management Studio
-- ============================================

-- Create Database
CREATE DATABASE smarthd;
GO

USE smarthd;
GO

-- ============================================
-- USERS TABLE
-- ============================================
CREATE TABLE users (
    user_id INT IDENTITY(1,1) PRIMARY KEY,
    full_name NVARCHAR(100) NOT NULL,
    email NVARCHAR(100) NOT NULL UNIQUE,
    password NVARCHAR(255) NOT NULL,  -- BCrypt encrypted
    phone NVARCHAR(20),
    address NVARCHAR(255),
    role NVARCHAR(20) NOT NULL DEFAULT 'CUSTOMER',  -- ADMIN, STAFF, CUSTOMER
    account_status NVARCHAR(20) NOT NULL DEFAULT 'ACTIVE',  -- ACTIVE, INACTIVE
    created_date DATETIME DEFAULT GETDATE(),
    updated_date DATETIME DEFAULT GETDATE()
);
GO

-- ============================================
-- INSERT DEFAULT ADMIN ACCOUNT
-- Password: admin123 (BCrypt hashed)
-- ============================================
INSERT INTO users (full_name, email, password, phone, address, role, account_status)
VALUES (
    'Admin User',
    'admin@athukoralatraders.com',
    '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LpMSCHclF2.',
    '0712695288',
    'Athukorala Traders, Main Street',
    'ADMIN',
    'ACTIVE'
);
GO

-- INSERT DEFAULT STAFF ACCOUNT
-- Password: staff123 (BCrypt hashed)
INSERT INTO users (full_name, email, password, phone, address, role, account_status)
VALUES (
    'Staff User',
    'staff@athukoralatraders.com',
    '$2a$10$8K1p/a0dR1xqM3gNb7VEHOlOXEPHZxpKxvH6YxJOQWqM4q3VlGri.',
    '0711111111',
    'Athukorala Traders, Main Street',
    'STAFF',
    'ACTIVE'
);
GO

-- ============================================
-- VIEW: See all users (for verification)
-- ============================================
-- SELECT * FROM users;

PRINT 'Database setup complete!';
PRINT 'Admin login: admin@athukoralatraders.com / admin123';
PRINT 'Staff login: staff@athukoralatraders.com / staff123';
GO
