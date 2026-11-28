var express = require('express');
var router = express.Router();
var mongoose = require('mongoose');

router.get('/', function(req, res, next) {
  res.send('respond with a resource');
});

var Student = mongoose.model('Student', new mongoose.Schema({
  name: String, usn: String, branch: String, semester: Number
}));

router.post('/add', (req, res) => {
  new Student(req.body).save()
    .then(() => res.send('Student added successfully'))
    .catch(err => res.status(500).send(err.message));
});

router.get('/all', (req, res) => {
  Student.find()
    .then(students => res.json(students))
    .catch(err => res.status(500).send(err.message));
});

router.get('/search/:usn', (req, res) => {
  Student.find({ usn: req.params.usn })
    .then(students => students.length ? res.json(students) : res.send('Student not found'))
    .catch(err => res.status(500).send(err.message));
});

router.put('/update/:usn', function(req, res) {
  Student.findOneAndUpdate(
    { usn: req.params.usn },
    { name: req.body.name, branch: req.body.branch, semester: req.body.semester },
    { new: true }
  )
    .then(student => res.send(student ? 'Student updated successfully' : 'Student not found'))
    .catch(err => res.status(500).send(err.message));
});

router.put('/update', function(req, res) {
  Student.findOneAndUpdate(
    { usn: req.body.usn },
    { name: req.body.name, branch: req.body.branch, semester: req.body.semester },
    { new: true }
  )
    .then(student => res.send(student ? 'Student updated successfully' : 'Student not found'))
    .catch(err => res.status(500).send(err.message));
});

router.delete('/delete/:usn', function(req, res) {
  Student.findOneAndDelete({ usn: req.params.usn })
    .then(student => res.send(student ? 'Student deleted successfully' : 'Student not found'))
    .catch(err => res.status(500).send(err.message));
});

router.delete('/delete', function(req, res) {
  Student.findOneAndDelete({ usn: req.body.usn })
    .then(student => res.send(student ? 'Student deleted successfully' : 'Student not found'))
    .catch(err => res.status(500).send(err.message));
});

module.exports = router;
