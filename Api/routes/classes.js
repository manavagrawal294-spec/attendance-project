const router = require('express').Router();
// const connection = require('../include/dbconnection');
// const loginService = require('../services/LoginService');
const ClassesService = require('../services/ClassesService');
router.post('/new', (req, res) => {
    ClassesService.addClass(req.body)
        .then(result => {
            res.status(200).json({ message: "Class added successfully", result });
        })
        .catch(err => {
            res.status(500).json({ error: err.message });
        });
});
router.get('/all', (req, res) => {
    ClassesService.getAllClasses()
        .then(result => {
            res.status(200).json({ message: "Classes retrieved successfully", result });
        })
        .catch(err => {
            res.status(500).json({ error: err.message });
        });
});
router.delete('/:id', (req, res) => {
    const classId = req.params.id;
    ClassesService.deleteClass(classId)
        .then(result => {
            res.status(200).json({ message: "Class deleted successfully", result });
        })
        .catch(err => {
            res.status(500).json({ error: err.message });
        });
});

module.exports = router;



