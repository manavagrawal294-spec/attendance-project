import axios from "axios";

class StudentServices {
  getAll() {
    return new Promise((resolve, reject) => {
      axios.get("/api/student")
        .then(response => resolve(response))
        .catch(() => reject("not found"));
    });
  }

  save(data) {
    return new Promise((resolve, reject) => {
      axios.post("/api/student/new", data)
        .then(response => resolve(response))
        .catch(() => reject("not found"));
    });
  }

  delete(studentId) {
    return new Promise((resolve, reject) => {
      axios.delete(`/api/student/${studentId}`)
        .then(response => resolve(response))
        .catch(() => reject("not found"));
    });
  }
  getStudentsByClassId(classId) {
    return new Promise((resolve, reject) => {
      axios.get(`/api/student/class/${classId}`)
        .then(response => resolve(response))
        .catch(() => reject("not found"));
    });
  }
}

export default new StudentServices();