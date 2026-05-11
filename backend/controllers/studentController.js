const { client } = require('../config/db');
const { v4: uuidv4 } = require('uuid');

exports.getStudents = async (req, res) => {
  try {
    const ids = await client.sMembers('students');
    if (ids.length === 0) return res.json([]);
    const students = await Promise.all(
      ids.map(async (id) => {
        const data = await client.hGetAll(`student:${id}`);
        return { id, ...data };
      })
    );
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getStudent = async (req, res) => {
  try {
    const data = await client.hGetAll(`student:${req.params.id}`);
    if (!data || Object.keys(data).length === 0)
      return res.status(404).json({ message: 'Student not found' });
    res.json({ id: req.params.id, ...data });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createStudent = async (req, res) => {
  try {
    const id = uuidv4();
    const { name, email, course, allowance, year, section } = req.body;
    await client.hSet(`student:${id}`, {
      name:      name || '',
      email:     email || '',
      course:    course || '',
      allowance: String(allowance || 0),
      year:      year || '',
      section:   section || ''
    });
    await client.sAdd('students', id);
    res.status(201).json({ id, ...req.body });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.updateStudent = async (req, res) => {
  try {
    const exists = await client.sIsMember('students', req.params.id);
    if (!exists) return res.status(404).json({ message: 'Student not found' });
    const { name, email, course, allowance, year, section } = req.body;
    await client.hSet(`student:${req.params.id}`, {
      name:      name || '',
      email:     email || '',
      course:    course || '',
      allowance: String(allowance || 0),
      year:      year || '',
      section:   section || ''
    });
    res.json({ id: req.params.id, ...req.body });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.deleteStudent = async (req, res) => {
  try {
    await client.del(`student:${req.params.id}`);
    await client.sRem('students', req.params.id);
    res.json({ message: 'Student deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};