
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();
const pool=require('./config/db');
// Connect feedback router
const feedbackRoutes = require('./routes/Feedback');
const app=express();
// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// API routes
app.use('/api/feedback', feedbackRoutes);

// Home API
app.get('/', (req, res) => {
    res.send("Feedback API is running");
});

// postger connection
const PORT = process.env.PORT || 5000;
 
pool.query('SELECT NOW()').then((result)=>{
    console.log('PostgreSql connected successfully');
    app.listen(PORT,'0.0.0.0',()=>{
        console.log(`Server is running on port ${PORT}`);
    });
})
.catch((error) => {
    console.log('PostgreSQL connection failed:',error.message);
});