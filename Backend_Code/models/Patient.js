const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    phone: {
        type: String,
    },
    address: {
        type: String,
    },
    // Link to reports (or embed them if they are simple)
    reports: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Report',
    }],
});

module.exports = mongoose.model('Patient', patientSchema);