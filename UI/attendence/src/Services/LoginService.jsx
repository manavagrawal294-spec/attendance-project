import axios from "axios";
// import axios from "../Config/Apis";
class LoginService {
    login(email, password) {
        {
            let p = new Promise((resolve, reject) => {
                axios.post("/api/login", {
                    email: email,
                    password: password
                }).then((response) => {
                    resolve(response.data);
                }).catch((error) => {
                    reject(error.response.data.message);
                });
            });
            return p;
        }
    }
    changePassword(uid, oldPassword, newPassword) {
        {
            let p = new Promise((resolve, reject) => {
                axios.post("/api/login/changePassword", {
                    uid: uid,
                    oldPassword: oldPassword,
                    newPassword: newPassword
                }).then((response) => {
                    resolve(response.data);
                }).catch((error) => {
                    reject(error.response.data.message);
                });
            });
            return p;
        }
    }

}
export default new LoginService();