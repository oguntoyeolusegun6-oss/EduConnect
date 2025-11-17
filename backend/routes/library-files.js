const express = require('express');
const router = express.Router();
const libraryController = require('../controllers/libraryController');

router.post('/', libraryController.createLibraryFile);
router.get('/teacher/:teacherId', libraryController.getLibraryFilesByTeacher);
router.post('/:id/add-to-course', libraryController.addLibraryFileToCourse);
router.put('/:id', libraryController.updateLibraryFile);
router.delete('/:id', libraryController.deleteLibraryFile);

module.exports = router;
