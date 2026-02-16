import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
// import './App.css'
import axios from 'axios';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './Components/Login.jsx';
import DashBoard from './Components/DashBoard.jsx';
import Classes from './Components/Classes.jsx';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Subjects from './Components/Subjects.jsx';
import Student from './Components/Student.jsx';
import Password from './Components/Password.jsx';
import Attendance from './Components/Attendance.jsx';
import Report from './Components/Report.jsx';


function App() {
  const [count, setCount] = useState(0)
  axios.defaults.baseURL = 'http://localhost:3000';

  return (
    <>

      <BrowserRouter>
        <Routes>
          {/* <Route path='/' element={<Home />} /> */}
          <Route path='/' element={<Login />} />
          <Route path='/dashboard' element={<DashBoard />} >
            <Route path='classes' element={<Classes></Classes>}></Route>
            <Route path='subjects' element={<Subjects></Subjects>}></Route>
            <Route path='student' element={<Student></Student>}></Route>
            <Route path='password' element={<Password></Password>}></Route>
            <Route path='attendance' element={<Attendance></Attendance>}></Route>
            <Route path='report' element={<Report></Report>}></Route>

            
            {/* <Route path='logout' element={<Student></Student>}></Route> */}
          </Route>

          {/* <Route path='/register' element={<Register />} /> */}
        </Routes>
      </BrowserRouter>
      <ToastContainer />

    </>
  )
}

export default App
