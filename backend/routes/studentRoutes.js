const express = require('express');
const router  = express.Router();
const {
  getStudents, getStudent,
  createStudent, updateStudent, deleteStudent
} = require('../controllers/studentController');

// Express middleware — Challenge #1 ✅
const logRequest = (req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  next();
};

router.use(logRequest);

router.get('/',       getStudents);
router.post('/',      createStudent);
router.get('/:id',    getStudent);
router.put('/:id',    updateStudent);
router.delete('/:id', deleteStudent);

module.exports = router;