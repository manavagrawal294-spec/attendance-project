import axios from "axios";
// import axios from "../Config/Apis";

class SubjectServices {
    getAll() {
        let p = new Promise((resolve, reject) => {
            axios.get("/api/subjects").then(response => {
                resolve(response)
            }).catch(() => {
                reject("not found")
            })

        })
        return p;
    }
    save(data) {
        let p = new Promise((resolve, reject) => {
            axios.post("/api/subjects/new", data).then(response => {
                resolve(response)
            }).catch(() => {
                reject("not found")
            })
        })
        return p;
    }
    delete(classId) {
        let p = new Promise((resolve, reject) => {
            axios.delete(`/api/classes/${classId}`).then(response => {
                resolve(response)
            }).catch(() => {
                reject("not found")
            })
        })  
        return p;;
    }
    getSubjectsByClassId(classId) {
        let p = new Promise((resolve, reject) => {
            axios.get(`/api/subjects/class/${classId}`).then(response => {
                resolve(response)
            }).catch(() => {
                reject("not found")
            })
        })
        return p;
    }

}
export default new SubjectServices();