const mongoose = require('mongoose');

const hospitalSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    location: {
        type: String,
        required: true,
    },
    description: {
        type: String,
    },
    services: [String], // An array of strings for services offered
    photoGallery: [String], // An array of image URLs
    priceList: {
        type: mongoose.Schema.Types.Mixed, // Stores a flexible object
    },
});

module.exports = mongoose.model('Hospital', hospitalSchema);