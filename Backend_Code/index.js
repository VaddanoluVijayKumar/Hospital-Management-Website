require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 5000;

// Connect to MongoDB
mongoose.connect(process.env.DATABASE_URL, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('Could not connect to MongoDB:', err));

// Middleware
app.use(cors()); // Allows cross-origin requests from your frontend
app.use(express.json()); // Parses incoming JSON requests

// Routes
const quotesRouter = require('./routes/quotes');
const hospitalsRouter = require('./routes/hospitals');
const patientsRouter = require('./routes/patients');

app.use('/api/quotes', quotesRouter);
app.use('/api/hospitals', hospitalsRouter);
app.use('/api/patients', patientsRouter);

// Start the server
app.listen(port, () => {
    console.log(`Server is running on port: ${port}`);
});