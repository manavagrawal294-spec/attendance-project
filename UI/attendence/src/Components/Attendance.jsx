import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import AttendanceService from "../Services/AttendanceService";
import StudentService from "../Services/StudentServices";
import { toast } from "react-toastify";
import ClassesServices from "../Services/ClassesServices";
import SubjectService from "../Services/SubjectService";

export default function Attendance() {
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ mode: 'onChange' });
    const [attendanceData, setAttendanceData] = useState([]);
    const [studentData, setStudentData] = useState([]);
    const [classData, setClassesData] = useState([]);
    const [subjectData, setSubjectData] = useState([]);

    useEffect(() => {
        AttendanceService.getAllAttendance().then(res => {
            setAttendanceData(res.data.data);
        });


        ClassesServices.getAll().then(res => {
            setClassesData(res.data.result);
        });
    }, []);

    const onSubmit = (data) => {
        data.attendance = studentData;
        console.log("Attendance Data Submitted: ", data);

        AttendanceService.addAttendance(data)
            .then((response) => {
                console.log("Attendance saved successfully: ", response);
                toast.success("Attendance saved successfully");
                // AttendanceService.getAll().then(res => {
                //     setAttendanceData(res.data.data);
                // });
            })
            .catch((error) => {
                console.error("Error saving attendance: ", error);
                toast.error("Attendance save failed");
            });
    };

    const getStudentName = (sid) => {
        const student = studentData.find(s => s.id === sid || s.sid === sid);
        return student ? student.name : "riya";
    };

    return (
        <div className="card">
            <div className="card-header">
                <h4 className="card-title">Add Attendance</h4>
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
                                    setStudentData(data);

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
                            <select required className={`form-control ${errors.sid ? 'is-invalid' : ''}`} {...register('sid', { required: 'Subject is required' })} >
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


                    </div>

                    {/* <button type="submit" disabled={isSubmitting} className="btn btn-primary">
                        {isSubmitting ? "Saving..." : "Save Attendance"}
                    </button> */}


                    <table className="table mt-4 table-bordered text-center">
                        <thead className="table-dark">
                            <tr>
                                <th>ID</th>
                                {/* <th>status</th> */}
                                <th>Student Name</th>
                                <th>Status</th>

                            </tr>
                        </thead>
                        <tbody>
                            {studentData.map((attendance) => (
                                <tr key={attendance.sid}>
                                    <td>{attendance.sid}</td>
                                    {/* <td>{attendance.status}</td> */}
                                    <td>{attendance.name}</td>
                                    <td><input type="checkbox" checked={attendance.status === "true"} onClick={() => {
                                        attendance.status = attendance.status === "true" ? "false" : "true";
                                        setStudentData([...studentData]);
                                        console.log('attendance status', studentData);
                                    }} /></td>

                                </tr>
                            ))}




                        </tbody>
                    </table>
                    <div className="mt-3 text-center">
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="btn btn-primary">

                            {isSubmitting ? "Saving..." : "Submit Attendance"}
                        </button>
                    </div>
                </form>

            </div>
        </div>
    );
}
