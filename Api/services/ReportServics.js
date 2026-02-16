const connection=require("../include/dbconnection");
class ReportService{
    getReportByStudent(studentId) {
        return new Promise((resolve, reject) => {
            const query = "SELECT * FROM attendance WHERE sid = ?";
            connection.query(query, [studentId], (err, results) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(results);
                }
            });
        });
    }
    getReportByClassIdAndDate(classId, subid, date) {
        return new Promise((resolve, reject) => {
            const query = "SELECT attendance.*,student.sid,student.name AS studentName FROM student left JOIN attendance ON attendance.sid = student.sid WHERE attendance.subid = ? AND attendance.date = ? ";
            // const query = "SELECT * FROM attendance WHERE subid = ? AND date = ?";
            console.log("Executing query: ", query, " with parameters: ", subid, date);
            connection.query(query, [ subid, date], (err, results) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(results);
                }
            });
        });
    }
}
module.exports = new ReportService();