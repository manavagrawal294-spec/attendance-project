const connection = require("../include/dbconnection");

class StudentService {
    getAllStudent() {
        return new Promise((resolve, reject) => {
            connection.query("SELECT student.*, classes.name AS className FROM student LEFT JOIN classes ON student.cid = classes.cid", (err, results) => {
                if (err) reject(err);
                else resolve(results);
            });
        });
    }

    addStudent(studentData) {
        return new Promise((resolve, reject) => {
            connection.query("INSERT INTO student (enrollment, name, cid) VALUES (?, ?, ?)", [studentData.enroll, studentData.name, studentData.cid], (err, results) => {
                if (err) reject(err);
                else resolve(results);
            });
        });
    }

    deleteStudent(id) {
        return new Promise((resolve, reject) => {
            connection.query("DELETE FROM student WHERE id = ?", [id], (err, results) => {
                if (err) reject(err);
                else resolve(results);
            });
        });
    }
    getStudentByClassId(classId) {
        return new Promise((resolve, reject) => {
            connection.query("SELECT * FROM student WHERE cid = ?", [classId], (err, results) => {
                if (err) reject(err);
                else resolve(results);
            });
        });
    }
}
module.exports = new StudentService();