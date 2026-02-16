import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import ClassesServices from '../Services/ClassesServices';
import { toast } from 'react-toastify';


export default function Classes() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm()
  const [classData, setClassData] = useState([]);
  useEffect(() => {
    ClassesServices.getAll().then(response => {
      setClassData(response.data.result);
      console.log(response)
    })
  }, []);
  const onSubmit = async (data) => {
    try {
      console.log('class data', data)
      ClassesServices.save(data).then((response) => {
        console.log('Class saved successful:', response)
        toast.success('Class saved successfully');
        // Handle successful login (e.g., redirect, store token, etc.)
      }).catch((error) => {
        console.error('Class save failed:', error)
        toast.error('Class save failed');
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
                  <h4 className="card-title mb-4 text-center"> Add Class</h4>
                  <form onSubmit={handleSubmit(onSubmit)} noValidate>
                    <div className="mb-3">
                      <label className="form-label">Class Title</label>
                      <input
                        type="text"
                        className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                        {...register('name', { required: 'Name is required' })}
                      />
                      {errors.name && <div className="invalid-feedback">{errors.name.message}</div>}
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
                <th></th>

              </tr>
            </thead>
            <tbody>
              {
                classData.map((item, index) => {
                  return (
                    <tr>

                      <td>{item.cid}</td>
                      <td>{item.name}</td>
                      <td><button className='btn btn-sm btn-danger' onClick={() => {
                        ClassesServices.delete(item.cid).then((response) => {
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
