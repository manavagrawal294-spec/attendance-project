import React from "react";
import { useForm } from 'react-hook-form'
import LoginService from "../Services/LoginService";

function Password() {
    const { register, handleSubmit, formState: { errors } } = useForm()

    return (
        <div>
            <h2>Password:</h2>
            <form noValidate onSubmit={handleSubmit((data) => {
                console.log('password change data', data)
                LoginService.changePassword(sessionStorage.getItem('user') ? JSON.parse(sessionStorage.getItem('user')).uid : '', data.currentPassword, data.newPassword).then((response) => {
                    console.log('Password change successful:', response)
                    alert('Password changed successfully');
                    // Handle successful login (e.g., redirect, store token, etc.)
                }).catch((error) => {
                    console.error('Password change failed:', error)
                    alert('Password change failed');
                    // Handle login failure (e.g., show error message)
                })


            })}>
                <div className="mb-3">
                    <label className="form-label">Current Password</label>
                    <input
                        type="password"
                        className={`form-control `}
                        {...register('currentPassword', { required: 'Current Password is required' })}
                    />
                    {errors.currentPassword && <div className="invalid-feedback">{errors.currentPassword.message}</div>}
                </div>
                <div className="mb-3">
                    <label className="form-label">New Password</label>
                    <input
                        type="password"
                        className={`form-control `}
                        {...register('newPassword', { required: 'New Password is required' })}
                    />
                    {errors.newPassword && <div className="invalid-feedback">{errors.newPassword.message}</div>}
                </div>
                <div className="mb-3">
                    <label className="form-label">Confirm New Password</label>
                    <input
                        type="password"
                        className={`form-control `}
                        {...register('confirmNewPassword', { required: 'Confirm New Password is required' })}
                    />
                    {errors.confirmNewPassword && <div className="invalid-feedback">{errors.confirmNewPassword.message}</div>}
                </div>
                <div className="d-grid">
                    <button className="btn btn-primary" type="submit" >
                        Change Password
                    </button>
                </div>
            </form>
        </div>
    );
}

export default Password;
