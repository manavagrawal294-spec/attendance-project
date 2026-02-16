import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import ReportService from "../Services/ReportService";
import { toast } from "react-toastify";
import ClassesServices from "../Services/ClassesServices";
import SubjectService from "../Services/SubjectService";
import StudentService from "../Services/StudentServices";

export default function Report() {

    // const { register, handleSubmit, reset } = useForm();
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ mode: 'onChange' });

    const [reportData, setReportData] = useState([]);
    const [classData, setClassesData] = useState([]);
    const [subjectData, setSubjectData] = useState([]);
    useEffect(() => {
        ClassesServices.getAll().then(res => {
            setClassesData(res.data.result);
        });
    }, []);
    const onSubmit = async (data) => {
        console.log(data);

        try {
            const response =  ReportService.getReportByClassIdAndDate(data).then(res => {
                console.log('report response', res);
                setReportData(res.data.data);
                toast.success("Report generated successfully!");
            }).catch(error => {
                console.error("Error fetching report: ", error);
                toast.error("Failed to generate report");
                setReportData([]);
            });
            // console.log("Report data: ", response.data);
            // setReportData(response.data);
            // toast.success("Report generated successfully!");
        }
        catch (error) {
            toast.error("Failed to generate report");
        }
    };

    return (
        <div className="card">
            <div className="card-header">
                <h4 className="card-title">Generate Report</h4>
            </div>

            <div className="card-body">
                <form onSubmit={handleSubmit(onSubmit)} noValidate>
                    <div className="row">
                        <div className="col-md-4 mb-3">
                            <label className="form-label">Class </label>
                            <select required className={`form-control ${errors.cid ? 'is-invalid' : ''}`} {...register('cid', { required: 'Class is required' })} onChange={() => {
                                SubjectService.getSubjectsByClassId(document.querySelector('select[name="cid"]').value).then(res => {
                                    console.log('subjects by class id', res);
                                    setSubjectData(res.data.data);
                                });
                                StudentService.getStudentsByClassId(document.querySelector('select[name="cid"]').value).then(res => {
                                    console.log('students by class id', res);
                                    let data = res.data.result;
                                    data.forEach(element => {
                                        element.status = 'false'

                                    })
                                    console.log('student data', data);
                                    // setStudentData(data);

                                });
                            }} >
                                <option value="">Select Class</option>
                                {classData.map((item) => (
                                    <option key={item.cid} value={item.cid}>{item.name}</option>
                                ))}
                            </select>
                            {errors.cid && <span className="text-danger">{errors.cid.message}</span>}
                        </div>
                        <div className="col-md-4 mb-3">
                            <label className="form-label">Subject </label>
                            <select  className='form-control' {...register('sid', { required: 'Subject is required' })} >
                                {subjectData.map((item) => (
                                    <option key={item.sid} value={item.sid}>{item.title}</option>
                                ))}
                            </select>
                            {errors.sid && <span className="text-danger">{errors.sid.message}</span>}

                        </div>
                        <div className="col-md-4 mb-3">
                            <label className="form-label">Date</label>
                            <input
                                type="date"
                                className={`form-control ${errors.date ? "is-invalid" : ""}`}
                                {...register("date", { required: "Date is required" })}
                            />
                            {errors.date && <span className="text-danger">{errors.date.message}</span>}
                        </div>

                                <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                                    {isSubmitting ? "Generating..." : "Generate Report"}
                                </button>
                    </div>
                    </form>       
                        <table className="table mt-4">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Student Name</th>
                    <th>Status</th>
                    {/* <th>Date</th> */}
                </tr>
            </thead>
            <tbody>
                {reportData.map((record) => (
                    <tr key={record.aid}>
                        <td>{record.aid}</td>
                        <td>{record.studentName}</td>
                        <td className={record.status === 'true' ? 'text-success' : 'text-danger'}>{record.status === 'true' ? 'Present' : 'Absent'}</td>
                        {/* <td>{new Date(record.date).toLocaleDateString()}</td> */}
                    </tr>
                ))}
            </tbody>
        </table>     
            </div>

        </div>
    
        // </div>
        
        


    );
}