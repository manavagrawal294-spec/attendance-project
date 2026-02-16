const express = require('express');
const router = express.Router();

const ReportService = require('../services/ReportServics');
const attendenceService = require('../services/AttendanceService');
const studentService = require('../services/StudentService');
const classService = require('../services/ClassesService');


// Main report
router.post('/', (req, res) => {
    console.log('Report request received with data: ', req.body);
    ReportService.getReportByClassIdAndDate(req.body.classId, req.body.sid, req.body.date)
        .then((report) => {
            res.status(200).json({ message: "Report retrieved successfully", data: report });
        })
        .catch((err) => {
            res.status(500).json({ error: err.message || "Failed to get report" });
        });
});


router.get('/attendance', (req, res) => {
    attendenceService.getAttendanceReport()
        .then((report) => {
            res.status(200).json({ message: "Attendance report retrieved successfully", data: report });
        })
        .catch((err) => {
            res.status(500).json({ error: err.message || "Failed to get attendance report" });
        });
});


router.get('/students', (req, res) => {
    studentService.getStudentReport()
        .then((report) => {
            res.status(200).json({ message: "Student report retrieved successfully", data: report });
        })
        .catch((err) => {
            res.status(500).json({ error: err.message || "Failed to get student report" });
        });
});


router.get('/classes', (req, res) => {
    classService.getClassReport()
        .then((report) => {
            res.status(200).json({ message: "Class report retrieved successfully", data: report });
        })
        .catch((err) => {
            res.status(500).json({ error: err.message || "Failed to get class report" });
        });
});

module.exports = router;