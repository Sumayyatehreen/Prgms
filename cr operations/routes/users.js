var express = require('express');
var router = express.Router();
var mongoose = require('mongoose');

/* GET users listing. */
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

module.exports = router;
