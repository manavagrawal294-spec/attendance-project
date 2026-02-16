const connection = require("../include/dbconnection");

class AttendanceService {
    getAllAttendance() {
        return new Promise((resolve, reject) => {
            connection.query("SELECT attendance.*, student.name AS studentName FROM attendance LEFT JOIN student ON attendance.sid = student.id", (err, results) => {
                if (err) reject(err);
                else resolve(results);
            });
        });
    }

    addAttendance(attendanceData) {
        console.log("Adding attendance records: ", attendanceData);
        return new Promise((resolve, reject) => {
            if (!attendanceData || !Array.isArray(attendanceData.attendance) || attendanceData.attendance.length === 0) {
                return resolve({ message: "No attendance records to add" });
            }
            const insertPromises = attendanceData.attendance.map(record => {

                return new Promise(async (res, rej) => {
                    // let status =await this.findAttendanceBySidDateSubjectId(record.sid, attendanceData.date, attendanceData.sid);
                    // if(status === "true"){
                    //     return res({ message: `Attendance for student ID ${record.sid} on date ${attendanceData.date} for subject ID ${attendanceData.sid} already exists` });
                    // }
                    
                    connection.query(
                        "INSERT INTO attendance (sid, date, subid,status) VALUES (?, ?, ?,?)",
                        [record.sid, attendanceData.date, attendanceData.sid, record.status],
                        (err, results) => {
                            if (err) {
                                console.error("Error inserting record: ", err);
                                rej(err);
                            } else res(results);
                        }
                    );
                });
            });

            Promise.all(insertPromises)
                .then(results => resolve({ message: "Attendance records added successfully", results }))
                .catch(err => reject(err));
        });
    }

    deleteAttendance(id) {
        return new Promise((resolve, reject) => {
            connection.query("DELETE FROM attendance WHERE id = ?", [id], (err, results) => {
                if (err) reject(err);
                else resolve(results);
            });
        });
    }
    findAttendanceBySidDateSubjectId(sid, date, subid) {
        return new Promise((resolve, reject) => {
            connection.query("SELECT * FROM attendance WHERE sid = ? AND date = ? AND subid = ?", [sid, date, subid], (err, results) => {
                if (err) reject(err);
                else {
                    if (results.length > 0) resolve("true");
                    else
                        resolve("false");
                }
            });
        });
    }
}
module.exports = new AttendanceService();