import axios from "axios";

class ReportService {
    getReport(data) {
        return new Promise((resolve, reject) => {
            axios.post(`/api/report`, data)
                .then(response => resolve(response))
                .catch(() => reject("not found"));
        });
    }
    getReportByClassIdAndDate(data) {
        return new Promise((resolve, reject) => {
            axios.post(`/api/report`, data)
                .then(response => resolve(response))
                .catch((error) => {
                    console.error("Error fetching report: ", error); 
                    reject(error); 
                });
        });
    }
}


export default new ReportService();
