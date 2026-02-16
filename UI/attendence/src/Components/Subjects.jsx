import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import ClassesServices from '../Services/ClassesServices';
import { toast } from 'react-toastify';
import SubjectService from '../Services/SubjectService';


export default function Subjects() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm()
  const [classData, setClassData] = useState([]);
  const [subjectData, setSubjectData] = useState([]);
  useEffect(() => {
    ClassesServices.getAll().then(response => {
      setClassData(response.data.result);
      console.log(response)
    });
    SubjectService.getAll().then(response => {
      setSubjectData(response.data.data);
      console.log(response)
    });

  }, []);
  const onSubmit = async (data) => {
    try {
      console.log('subject data', data)
      SubjectService.save(data).then((response) => {
        console.log('Subject saved successful:', response)
        toast.success('Subject saved successfully');
        // Handle successful login (e.g., redirect, store token, etc.)
      }).catch((error) => {
        console.error('Subject save failed:', error)
        toast.error('Subject save failed');
        // Handle login failure (e.g., show error message)
      });


    } catch (err) {
      console.error(err)
    }
  }
  return (
    <>

      <div className="card text-center">
        <div className="card-header">

          <div className="row justify-content-center">
            <div className="col-md-12 col-lg-12">
              <div className="card shadow-sm">
                <div className="card-body">
                  <h4 className="card-title mb-4 text-center"> Add Subjects</h4>
                  <form onSubmit={handleSubmit(onSubmit)} noValidate>
                     <div className="mb-3">
                      <label className="form-label">Class ID</label>
                     <select className={`form-control ${errors.cid ? 'is-invalid' : ''}`} {...register('cid')}>
                       {classData.map((item) => (
                         <option key={item.cid} value={item.cid}>{item.name}</option>
                       ))}
                     </select>
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Subject Title</label>
                      <input
                        type="text"
                        className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                        {...register('title', { required: 'Title is required' })}
                      />
                      {errors.title && <div classtitle="invalid-feedback">{errors.title.message}</div>}
                    </div>
                   



                    {/* <div className="mb-3 form-check">
                  <input type="checkbox" className="form-check-input" id="remember" {...register('remember')} />
                  <label className="form-check-label" htmlFor="remember">Remember me</label>
                </div> */}

                    <div className="d-grid">
                      <button className="btn btn-primary" type="submit" disabled={isSubmitting}>
                        Save
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="card-body">

        </div>
        <div className="card-footer text-body-secondary">
        </div>
      </div>
      <div className="card text-center">
        <div className="card-header">
          Classes List
        </div>
        <div className="card-body">
          <table className="table">
            <thead>
              <tr>
                <th scope="col">#</th>
                <th scope="col">Title</th>
                <th scope="col">Class</th>
                <th></th>

              </tr>
            </thead>
            <tbody>
              {
                subjectData.map((item, index) => {
                  return (
                    <tr>

                      <td>{item.sid}</td>
                      <td>{item.title}</td>
                      <td>{item.name}</td>
                      <td><button className='btn btn-sm btn-danger' onClick={() => {
                        ClassesServices.delete(item.sid).then((response) => {
                          console.log('Class deleted successfully:', response)
                          toast.success('Class deleted successfully');
                        }).catch((error) => {
                          console.error('Class delete failed:', error)
                          toast.error('Class delete failed');
                        })
                      }} >Delete</button></td>
                    </tr>
                  )
                })
              }
            </tbody>
          </table>
        </div>
        <div className="card-footer text-body-secondary">
        </div>
      </div>

    </>
  )
}
