import React from 'react'
import { useForm } from 'react-hook-form'

import axios from 'axios';

export default function ExcelUpload() {
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm()
    const uploadExcel = async (data) => {
        try {
            const formData = new FormData();
            formData.append('file', data.file[0]);

            const response = await axios.post('/api/student/upload', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });
            console.log('Excel upload successful:', response);
          //  toast.success('Excel uploaded successfully');
        } catch (error) {
            console.error('Excel upload failed:', error);
            //toast.error('Excel upload failed');
        }
    }
    return (
        <div className='mt-4'>
            <h4>Upload Students via Excel</h4>
            <form onSubmit={handleSubmit(uploadExcel)}>
                <input
                    type="file"
                    accept=".xlsx,.xls"
                    className='form-control'
                    {...register("file", { required: true })}
                />
                <button className='btn btn-success' type="submit">Upload Excel</button>
            </form>
            {/* <button>Upload</button> */}
        </div>
    )
}
