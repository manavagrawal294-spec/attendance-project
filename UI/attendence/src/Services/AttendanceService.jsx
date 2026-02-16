import axios from "axios";

class AttendanceService{
    getAllAttendance(){
        return new Promise((resolve, reject) => {
            axios.get("/api/attendance/all")
            .then(response => resolve(response))
            .catch(() => reject("not found"));
        });
}
    addAttendance(attendanceData){
        return new Promise((resolve, reject) => {
            axios.post("/api/attendence/add", attendanceData)
            .then(response => resolve(response))
            .catch(() => reject("not found"));
        });
    }
    deleteAttendance(id){
        return new Promise((resolve, reject) => {
            axios.delete(`/api/attendance/${id}`)
            .then(response => resolve(response))
            .catch(() => reject("not found"));
        });
    }
}
export default new AttendanceService();