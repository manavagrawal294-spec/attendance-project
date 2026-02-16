const express = require('express');
const cors=require('cors');
const app=express();
app.use(cors());
app.use(express.json());
app.use('/api/login',require('./routes/login'));
app.use('/api/classes',require('./routes/classes'));
app.use('/api/subjects',require('./routes/subjects'));
app.use('/api/student',require('./routes/student'));
app.use('/api/attendence',require('./routes/attendance'));
app.use('/api/report',require('./routes/reports'));


app.listen(process.env.PORT,()=>{
    console.log(`Server is running on port ${process.env.PORT}`);
});