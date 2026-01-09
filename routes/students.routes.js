const express = require('express');
const router = express.Router();

const {
  getStudents,
  getStudentById,
  renderStudentsPage,
} = require('../controllers/students.controller');

// หน้า EJS (ต้องมาก่อน /:id)
router.get('/view', renderStudentsPage);

// API JSON
router.get('/', getStudents);
router.get('/:id', getStudentById);

module.exports = router;
