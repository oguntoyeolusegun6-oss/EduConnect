const express = require('express');
const router = express.Router();
const courseController = require('../controllers/courseController');

router.post('/', courseController.createCourse);
router.get('/', courseController.getAllCourses);
router.get('/:id', courseController.getCourseById);
router.get('/teacher/:teacherId', courseController.getCoursesByTeacher);
router.get('/course-code/:code', courseController.getCourseByCourseCode);
router.get('/:id/students', courseController.getEnrolledStudents);
router.put('/:id', courseController.updateCourse);
router.put('/:id/payment-status', courseController.updatePaymentStatus);
router.delete('/:id', courseController.deleteCourse);

module.exports = router;
