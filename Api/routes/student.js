const router = require('express').Router();
const studentService = require('../services/StudentService');
const multer = require('multer');
const XLSX = require('xlsx');
const upload = multer({ storage: multer.memoryStorage() });

router.get('/', (req, res) => {
  studentService.getAllStudent()
    .then((students) => {
      res.status(200).json({ message: 'Students retrieved successfully', data: students });
    })
    .catch((err) => {
      res.status(500).json({ error: err.message || 'Failed to get students' });
    });
});

router.post('/new', (req, res) => {
  studentService.addStudent(req.body)
    .then(result => res.status(200).json({ message: "Student added successfully", result }))
    .catch(err => res.status(500).json({ error: err.message }));
});

router.delete('/:id', (req, res) => {
  studentService.deleteStudent(req.params.id)
    .then(result => res.status(200).json({ message: "Student deleted successfully", result }))
    .catch(err => res.status(500).json({ error: err.message }));
});
router.post("/upload", upload.single('file'), (req, res) => {
  try {
    const workbook = XLSX.read(req.file.buffer, { type: 'buffer' });
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const jsonData = XLSX.utils.sheet_to_json(worksheet);
    console.log('Parsed Excel Data:', jsonData);
    const studentPromises = jsonData.map(student => {
      return studentService.addStudent({
        enroll: student.enrollment,
        name: student.name,
        cid: student.cid
      });
    });
    Promise.all(studentPromises)
      .then(results => {
        return res.status(200).json({ message: 'File uploaded and data saved successfully', results });
      })
      .catch(err => {
        return res.status(500).json({ error: err.message || 'Failed to save student data' });
      });

  }
  catch (err) {
    return res.status(500).json({ error: err.message || 'File upload failed' });
  }
});
router.get('/class/:id', (req, res) => {
    const classId = req.params.id;
    studentService.getStudentByClassId(classId)
        .then((students) => {
            res.status(200).json({ message: 'Students retrieved successfully', result: students });
        })
        .catch((err) => {
            res.status(500).json({ error: err.message });
        });
});
module.exports = router;