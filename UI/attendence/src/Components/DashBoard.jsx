import React, { useEffect, useState } from 'react'
import { Link, Outlet } from 'react-router-dom'
import { ToastContainer, toast } from 'react-toastify';

export default function DashBoard() {
    const [showMobileMenu, setShowMobileMenu] = useState(false)
    const [userData, setUserData] = useState(null)
    const [isAdmin, setIsAdmin] = useState(false)

    useEffect(() => {
        const isLoggedIn = sessionStorage.getItem('login');
        if (!isLoggedIn == "false" || isLoggedIn == null) {
            window.location.href = '/';
        }
        else {
            const user = JSON.parse(sessionStorage.getItem('user'));

            setUserData(user);
            if (user.role && user.role === 1) {
                setIsAdmin(true);
            }
            console.log('user data', user);
        }
    }, []);
    return (
        <>
            <nav class="navbar navbar-expand-lg bg-primary">
                <div class="container-fluid">
                    <Link class="navbar-brand" to="../dashboard">Attendence Dashboard</Link>
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    <div class="collapse navbar-collapse" id="navbarSupportedContent">

                    </div>

                </div>

            </nav>
            <div className="d-flex" style={{ minHeight: '100vh' }}>
                {/* Sidebar (hidden on small screens) */}
                <aside className="bg-light border-end d-none d-md-flex flex-column" style={{ width: 250 }}>
                    <div className="p-3">
                        <h5 className="mb-3">Hello {userData?.name}</h5>
                        <nav className="nav flex-column text-center">
                            {/* <Link className="nav-link " to="/dashboard">Overview</Link> */}
                            {isAdmin == true &&
                                <div>

                                    <Link className="btn btn-info border border-primary nav-link" to="classes">Classes</Link>
                                    <Link className="btn btn-info border border-primary nav-link" to="subjects">Subjects</Link>
                                    <Link className="btn btn-info border border-primary nav-link" to="student">Student</Link>
                                    <Link className="btn btn-info border border-primary nav-link" to="attendance">Attendence</Link>
                                    
                                </div>
                            }
                            <Link className="btn btn-info border border-primary nav-link" to="password">Change Password</Link>
                            <button className="btn btn-info border border-primary nav-link " onClick={() => {
                                sessionStorage.clear();
                                window.location.href = '/';
                            }} >Logout</button>
                            <Link className="btn btn-info border border-primary nav-link" to="report">Report</Link>
                        </nav>
                    </div>
                </aside>

                {/* Mobile topbar */}
                <div className="d-md-none w-100">
                    <nav className="navbar navbar-light bg-light border-bottom">
                        <div className="container-fluid">
                            <button className="btn btn-outline-primary" onClick={() => setShowMobileMenu(true)}>
                                Menu
                            </button>
                            <span className="navbar-brand mb-0 h1">Attendance</span>
                        </div>
                    </nav>

                    {/* Mobile menu overlay */}
                    {showMobileMenu && (
                        <div className="position-fixed top-0 start-0 vw-100 vh-100 bg-white" style={{ zIndex: 1050 }}>
                            <div className="p-3 border-bottom d-flex justify-content-between align-items-center">
                                <h5 className="mb-0">Menu</h5>
                                <button className="btn btn-sm btn-outline-secondary" onClick={() => setShowMobileMenu(false)}>Close</button>
                            </div>
                            <div className="p-3">
                                <nav className="nav flex-column">
                                    <Link className="nav-link" to="/dashboard" onClick={() => setShowMobileMenu(false)}>Overview</Link>
                                    <Link className="nav-link" to="#" onClick={() => setShowMobileMenu(false)}>Classes</Link>
                                    <Link className="nav-link" to="#" onClick={() => setShowMobileMenu(false)}>Subjects</Link>
                                    <Link className="nav-link" to="#" onClick={() => setShowMobileMenu(false)}>Students</Link>
                                    <Link className="nav-link" to="/attendance" onClick={() => setShowMobileMenu(false)}>Attendance</Link>
                                    <Link className="nav-link text-danger" to="#" onClick={() => setShowMobileMenu(false)}>Logout</Link>
                                </nav>
                            </div>
                        </div>
                    )}
                </div>

                {/* Main content area */}
                <main className="flex-grow-1 p-4">
                    <div className="container-fluid">


                        {/* Outlet for nested routes if needed */}
                        <Outlet />
                    </div>
                </main>

            </div>
        </>

    )
}
