import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import StudentService from '../Services/StudentServices';
import { toast } from 'react-toastify';
import ClassesServices from '../Services/ClassesServices';
import ExcelUpload from './ExcelUpload';

export default function Student() {
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm()
    const [studentData, setStudentData] = useState([]);
    const [classData, setClassData] = useState([]);

    useEffect(() => {
        StudentService.getAll().then(response => {
            setStudentData(response.data.data);
            console.log(response)
        });
        ClassesServices.getAll().then(response => {
            setClassData(response.data.result);
            console.log(response)
        });
    }, []);
    const onSubmit = async (data) => {
        try {
            console.log('student data', data)
            StudentService.save(data).then((response) => {
                console.log('Student saved successful:', response)
                toast.success('Student saved successfully');
                // Handle successful login (e.g., redirect, store token, etc.)
            }).catch((error) => {
                console.error('Student save failed:', error)
                toast.error('Student save failed');
                // Handle login failure (e.g., show error message)
            });
        } catch (err) {
            console.error(err)
        }
    }
   
    return (
        <>
            <div className="card">
                <div className="card-header">
                    <div className="row justify-content-center">
                        <div className="col-md-12 col-lg-12">
                            <div className="card shadow-sm">
                                <div className="card-body">
                                    <h4 className="card-title mb-4 "> Add Student</h4>
                                    <form onSubmit={handleSubmit(onSubmit)} noValidate>
                                        <div className="mb-3">
                                            <label className="form-label text-primary">Student Name</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                {...register("name", { required: "Student name is required" })}
                                            />
                                            {errors.name && <span className="text-danger">{errors.name.message}</span>}
                                        </div>
                                        <div className="mb-3">
                                            <label className="form-label">Student Enrollment</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                {...register("enroll", { required: "Student enroll is required" })}
                                            />
                                            {errors.enroll && <span className="text-danger">{errors.enroll.message}</span>}
                                        </div>
                                        <div className="mb-3">
                                            <label className="form-label">Class </label>
                                            <select className={`form-control ${errors.cid ? 'is-invalid' : ''}`} {...register('cid')}>
                                                {classData.map((item) => (
                                                    <option key={item.cid} value={item.cid}>{item.name}</option>
                                                ))}
                                            </select>
                                        </div>
                                        <button type="submit" disabled={isSubmitting} className="btn btn-primary">
                                            {isSubmitting ? "Saving..." : "Save Student"}
                                        </button>
                                    </form>
                                  <ExcelUpload></ExcelUpload>
                                    <table className="table mt-4">
                                        <thead>
                                            <tr>
                                                <th>ID</th>
                                                <th>Name</th>
                                                <th>Enrollment</th>
                                                <th>Class ID</th>
                                                <th></th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {studentData.map((student) => (
                                                <tr key={student.sid}>
                                                    <td>{student.sid}</td>
                                                    <td>{student.name}</td>
                                                    <td>{student.enrollment}</td>
                                                    <td>{student.className}</td>
                                                    <td><button className="btn btn-danger btn-sm" onClick={() => deleteStudent(student.sid)}>Delete</button></td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </>
    )
}