import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import LoginService from '../Services/LoginService'
import { useNavigate } from 'react-router-dom'

export default function Login() {
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm()
    const navigation = useNavigate();
    const [loginFailed, setLoginFailed] = useState(false)

    const onSubmit = async (data) => {
        try {
            console.log('login submit', data)
            LoginService.login(data.email, data.password).then((response) => {
                console.log('Login successful:', response)
                setLoginFailed(false);
                sessionStorage.setItem('login',"true");
                sessionStorage.setItem('user',JSON.stringify(response.data));
                navigation("dashboard")
                // Handle successful login (e.g., redirect, store token, etc.)
            }).catch((error) => {
                console.error('Login failed:', error)
                setLoginFailed(true)
                // Handle login failure (e.g., show error message)
            });

        } catch (err) {
            console.error(err)
        }
    }

    return (
        <div className="container py-5">
            <div className="row justify-content-center">
                <div className="col-md-6 col-lg-4">
                    <div className="card shadow-sm">
                        <div className="card-body">
                            <h4 className="card-title mb-4 text-center">Sign in</h4>
                            <form onSubmit={handleSubmit(onSubmit)} noValidate>
                                <div className="mb-3">
                                    <label className="form-label">Email</label>
                                    <input
                                        type="email"
                                        className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                                        {...register('email', { required: 'Email is required' })}
                                    />
                                    {errors.email && <div className="invalid-feedback">{errors.email.message}</div>}
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">Password</label>
                                    <input
                                        type="password"
                                        className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                                        {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'Min 6 characters' } })}
                                    />
                                    {errors.password && <div className="invalid-feedback">{errors.password.message}</div>}
                                </div>

                                {/* <div className="mb-3 form-check">
                  <input type="checkbox" className="form-check-input" id="remember" {...register('remember')} />
                  <label className="form-check-label" htmlFor="remember">Remember me</label>
                </div> */}

                                <div className="d-grid">
                                    <button className="btn btn-primary" type="submit" disabled={isSubmitting}>
                                        {isSubmitting ? 'Signing in...' : 'Sign in'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
            {loginFailed == true &&
                <div class="alert alert-danger" role="alert">
                    Invalid login details
                </div>
            }
        </div>
    )
}
