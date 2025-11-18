# Payment Tracking Setup Guide

This guide will help you set up the payment tracking feature that allows app owners to charge teachers per course.

## Overview

The payment tracking system allows platform administrators to:
- Set a default platform fee (USD) that teachers must pay per course
- Track payment status for each course (paid/unpaid)
- View total platform revenue
- Manage and mark payments as received

## Database Migration

### Step 1: Connect to MySQL

Open your MySQL command line or MySQL Workbench and connect to your database:

```bash
mysql -u root -p
```

Enter your password: `Liberty2025!`

### Step 2: Select Database

```sql
USE educonnect_db;
```

### Step 3: Run Migration

Run the SQL migration file to add payment tracking columns to the courses table:

```sql
-- Add payment tracking columns to courses table
ALTER TABLE courses
ADD COLUMN platform_fee DECIMAL(10,2) DEFAULT 0.00 COMMENT 'USD amount teacher pays to app owner',
ADD COLUMN platform_fee_status ENUM('unpaid', 'paid') DEFAULT 'unpaid' COMMENT 'Payment status',
ADD COLUMN platform_fee_paid_at BIGINT COMMENT 'Timestamp when payment was made';

-- Update existing courses to have default values
UPDATE courses
SET platform_fee = 0.00,
    platform_fee_status = 'unpaid'
WHERE platform_fee IS NULL;
```

Alternatively, you can run the migration file directly:

```bash
# From the backend directory
mysql -u root -p educonnect_db < migrations/add_payment_tracking.sql
```

### Step 4: Verify Migration

Check that the new columns were added successfully:

```sql
DESCRIBE courses;
```

You should see the new columns:
- `platform_fee` (decimal)
- `platform_fee_status` (enum: 'unpaid', 'paid')
- `platform_fee_paid_at` (bigint)

## Backend Setup

The backend has been updated with new endpoints:

### New API Endpoints

1. **Create Course with Payment Fee**
   - Endpoint: `POST /api/courses`
   - New field: `platformFee` (optional, defaults to 0)

2. **Update Payment Status**
   - Endpoint: `PUT /api/courses/:id/payment-status`
   - Body: `{ "status": "paid" }` or `{ "status": "unpaid" }`

### Testing the Backend

Restart your backend server:

```bash
cd backend
node server.js
```

The server should start on port 3000.

## Frontend Setup

The frontend has been updated with new admin screens:

### New Admin Features

1. **Payment Dashboard** (`AdminPaymentDashboardScreen`)
   - View total platform revenue
   - See all courses with payment status
   - Mark courses as paid/unpaid
   - Track paid vs unpaid courses

2. **Payment Settings** (`AdminPaymentSettingsScreen`)
   - Configure default platform fee amount
   - View payment information and guidelines

### Accessing Admin Payment Features

1. Login as admin: `admin@educonnect.com` / `Liberty2025!`
2. From the main admin dashboard, tap the card icon (💳) in the top right
3. View the Payment Dashboard with all course payments
4. Tap the settings icon to configure default fee amounts
5. Mark individual courses as paid when payment is received

## How It Works

### For Teachers (Future Implementation)
- When creating a course, teachers will see the platform fee
- They can pay via integrated payment processor or manual payment
- Course remains in "unpaid" status until admin marks it as paid

### For Admins
- Set default platform fee in Payment Settings
- View all courses and their payment status
- Track total revenue from teacher payments
- Mark payments as received in Payment Dashboard
- Monitor unpaid courses and send reminders

## Default Fee Configuration

The default platform fee is currently set in the Payment Settings screen. This is a demonstration value and can be adjusted:

1. Navigate to Payment Dashboard
2. Tap the settings icon
3. Enter desired fee amount in USD
4. Save settings

Note: Currently this saves locally. In production, you would store this in the database as a platform setting.

## Production Considerations

For production deployment, consider:

1. **Payment Processing**: Integrate Stripe or PayPal for automated payments
2. **Email Notifications**: Send payment reminders to teachers
3. **Payment History**: Track payment dates and methods
4. **Receipts**: Generate payment receipts for teachers
5. **Refunds**: Implement refund processing
6. **Payment Plans**: Allow installment payments
7. **Currency Support**: Support multiple currencies
8. **Tax Handling**: Calculate and track taxes on platform fees

## Troubleshooting

### Migration Issues

**Problem**: Column already exists error
```
ERROR 1060: Duplicate column name 'platform_fee'
```

**Solution**: The columns were already added. No action needed.

---

**Problem**: Cannot connect to database
```
ERROR 2002: Can't connect to MySQL server
```

**Solution**:
1. Ensure MySQL is running
2. Check your connection credentials
3. Verify the database exists

### Backend Issues

**Problem**: Backend not connecting
**Solution**:
1. Ensure backend server is running (`node server.js`)
2. Check that you're on the same WiFi network
3. Verify Windows Firewall allows port 3000

## Support

For issues or questions, refer to the main README.md or check the backend logs for error details.
