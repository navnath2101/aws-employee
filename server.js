const express = require('express');
require('dotenv').config();

const app = express();

app.use(express.json());

// Health check API
app.get('/health', (req, res) => {
    res.json({
        status: 'UP',
        application: 'Employee Management System'
    });
});

// Employee CRUD APIs
app.use('/api/employees', require('./routes/employees'));

const PORT = process.env.PORT || 3000;

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});
