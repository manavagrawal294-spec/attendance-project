const router = require('express').Router();
const subjectService = require('../services/SubjectsService');
const { route } = require('./attendance');
router.get('/', (req, res) => {
    subjectService.getAllSubjects().then((subjects) => {
        res.status(200).json({ message: 'Subjects retrieved successfully', data: subjects });
    }).catch((err) => {
        res.status(500).json({ error: err.message });
    });
});

router.post('/new', (req, res) => {
    console.log(req.body);
    subjectService.addSubjects(req.body)
        .then(result => {
            res.status(200).json({ message: "Subject added successfully", result });
        })
        .catch(err => {
            res.status(500).json({ error: err.message });
        });
});
router.delete('/:id', (req, res) => {
    const subjectId = req.params.id;
    subjectService.deleteSubject(subjectId)
        .then(result => {
            res.status(200).json({ message: 'Subject deleted successfully', result });
        })
        .catch(err => {
            res.status(500).json({ error: err.message });
        });
});
router.get('/class/:id', (req, res) => {
    const classId = req.params.id;
    subjectService.getSubjectsByClassId(classId)
        .then((subjects) => {
            res.status(200).json({ message: 'Subjects retrieved successfully', data: subjects });
        })
        .catch((err) => {
            res.status(500).json({ error: err.message });
        });
});

module.exports = router;
