const connection = require("../include/dbconnection");
class LoginService {

    login(email, password) {
        const p = new Promise((resolve, reject) => {
            connection.query('SELECT uid,email,role,name FROM login WHERE email = ? AND password = ?', [email, password], (err, results) => {
                if (err) {
                    return reject('Database query error');
                }
                if (results.length > 0) {
                    resolve(results[0]);
                } else {
                    reject('Invalid email or password');
                }

            });
        });
        return p;
    }
    changePassword(uid, oldPassword, newPassword) {
        const p = new Promise((resolve, reject) => {
            connection.query("update login set password=? where uid=? and password=?", [newPassword, uid, oldPassword], (err, results) => {
                if (err) {
                    return reject('Database query error');
                }
                if (results.affectedRows > 0) {
                    resolve('Password changed successfully');
                } else {
                    reject('Old password is incorrect');
                }
            });
        });
        return p;
    }
    

}
module.exports = new LoginService();

