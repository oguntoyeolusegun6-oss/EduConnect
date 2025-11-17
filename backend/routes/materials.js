const express = require('express');
const router = express.Router();
const materialController = require('../controllers/materialController');

router.post('/', materialController.createMaterial);
router.get('/course/:courseId', materialController.getMaterialsByCourse);
router.get('/course/:courseId/visible', materialController.getVisibleMaterialsByCourse);
router.put('/:id', materialController.updateMaterial);
router.patch('/:id/toggle-visibility', materialController.toggleVisibility);
router.delete('/:id', materialController.deleteMaterial);

module.exports = router;
