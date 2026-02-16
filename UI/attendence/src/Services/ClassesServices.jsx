import axios from "axios";
// import axios from "../Config/Apis";

class ClassesServices {
    getAll() {
        let p = new Promise((resolve, reject) => {
            axios.get("/api/classes/all").then(response => {
                resolve(response)
            }).catch(() => {
                reject("not found")
            })

        })
        return p;
    }
    save(data) {
        let p = new Promise((resolve, reject) => {
            axios.post("/api/classes/new", data).then(response => {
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

}
export default new ClassesServices();