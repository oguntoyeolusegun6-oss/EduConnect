const express = require('express');
const router = express.Router();
const enrollmentController = require('../controllers/enrollmentController');

router.post('/', enrollmentController.createEnrollment);
router.get('/', enrollmentController.getAllEnrollments);
router.get('/student/:studentId', enrollmentController.getEnrollmentsByStudent);
router.get('/course/:courseId', enrollmentController.getEnrollmentsByCourse);
router.put('/:id/payment', enrollmentController.updatePaymentStatus);
router.delete('/:id', enrollmentController.deleteEnrollment);

module.exports = router;
