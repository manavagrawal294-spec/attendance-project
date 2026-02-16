const express = require('express');
const router = express.Router();
const attendanceService = require('../services/AttendanceService');
router.post('/add', (req, res) => {
    // console.log("Received attendance data: ", req.body);
    // res.status(200).json({ message: "Attendance endpoint hit successfully" });
    attendanceService.addAttendance(req.body)
        .then(result => {
            res.status(200).json({ message: "Attendance added successfully", result });
        })
        .catch(err => {
            res.status(500).json({ error: err.message });
        });
});
router.get('/all', (req, res) => {
    attendanceService.getAllAttendance()
        .then(result => {
            res.status(200).json({ message: "Attendance record retrieved successfully", result });
        })
        .catch(err => {
            res.status(500).json({ error: err.message });
        });
});
router.delete('/:id', (req, res) => {
    const attendanceId = req.params.id;
    attendanceService.deleteAttendance(attendanceId)
        .then(result => {
            res.status(200).json({ message: "Attendance record deleted successfully", result });
        })
        .catch(err => {
            res.status(500).json({ error: err.message });
        });
});

module.exports = router;