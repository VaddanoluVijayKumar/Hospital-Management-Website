const express = require('express');
const router = express.Router();
const Patient = require('../models/Patient');
const Report = require('../models/Report');

// GET all patients (for admin dashboard)
router.get('/', async (req, res) => {
    try {
        const patients = await Patient.find();
        res.json(patients);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST a new patient
router.post('/', async (req, res) => {
    const patient = new Patient(req.body);
    try {
        const newPatient = await patient.save();
        res.status(201).json(newPatient);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// GET reports for a specific patient
router.get('/:patientId/reports', async (req, res) => {
    try {
        const reports = await Report.find({ patient: req.params.patientId });
        res.json(reports);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;