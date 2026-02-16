const connection = require("../include/dbconnection");

class ClassesService {
    addClass(classData) {
        // Logic to add a new class
        const p = new Promise((resolve, reject) => {
            //   const { className, instructor, schedule } = classData;        
            const query = "INSERT INTO classes (name) VALUES (?)";
            connection.query(query, [classData.name], (err, result) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(result);
                }
            });
        });
        return p;
    }

    getAllClasses() {
        const p = new Promise((resolve, reject) => {
            const query = "SELECT * FROM classes";
            connection.query(query, (err, result) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(result);
                }
            });
        });
        return p;
    }
    deleteClass(classId) {
        const p = new Promise((resolve, reject) => {
            const query = "DELETE FROM classes WHERE cid = ?";
            connection.query(query, [classId], (err, result) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(result);
                }
            });
        });
        return p;
    }
}
module.exports = new ClassesService();