const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');
const { validateObjectId } = require('../middlewares');

// Advanced routes (must be before /:id routes)
router.get('/top', studentController.getTopStudents);
router.get('/stats/avg', studentController.getAverageScore);
router.get('/search', studentController.searchStudents);

// CRUD routes
router.post('/', studentController.createStudent);
router.get('/', studentController.getStudents);
router.get('/:id', validateObjectId, studentController.getStudentById);
router.put('/:id', validateObjectId, studentController.updateStudent);
router.delete('/:id', validateObjectId, studentController.deleteStudent);

// Update score
router.patch('/:id/score', validateObjectId, studentController.updateScore);

module.exports = router;
