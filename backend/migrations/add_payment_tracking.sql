-- Add payment tracking columns to courses table
-- Run this SQL in your MySQL database to add payment tracking features

ALTER TABLE courses
ADD COLUMN platform_fee DECIMAL(10,2) DEFAULT 0.00 COMMENT 'USD amount teacher pays to app owner',
ADD COLUMN platform_fee_status ENUM('unpaid', 'paid') DEFAULT 'unpaid' COMMENT 'Payment status',
ADD COLUMN platform_fee_paid_at BIGINT COMMENT 'Timestamp when payment was made';

-- Update existing courses to have default values
UPDATE courses
SET platform_fee = 0.00,
    platform_fee_status = 'unpaid'
WHERE platform_fee IS NULL;
