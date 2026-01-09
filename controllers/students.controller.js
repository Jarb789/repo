const students = require('../src/data/students');

// GET /students
function getStudents(req, res) {
  res.json(students);
}

// GET /students/:id
function getStudentById(req, res) {
  const id = Number(req.params.id);
  const student = students.find(s => s.id === id);

  if (!student) {
    return res.status(404).json({ message: 'Student not found' });
  }

  res.json(student);
}

// GET /students/search?name=...
function searchStudents(req, res) {
  const nameQuery = req.query.name;

  if (!nameQuery) {
    return res.json(students);
  }

  const result = students.filter(s =>
    s.name.toLowerCase().includes(nameQuery.toLowerCase())
  );

  res.json(result);
}

// GET /students/view
function renderStudentsPage(req, res) {
  res.render('students', { students });
}

module.exports = {
  getStudents,
  getStudentById,
  searchStudents,
  renderStudentsPage,
};
