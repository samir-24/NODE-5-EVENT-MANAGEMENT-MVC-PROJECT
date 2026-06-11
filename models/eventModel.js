const mongoose = require('mongoose');
const multer = require('multer');
const path = require('path');

const eventSchema = new mongoose.Schema({
    eventName: String,
    organizerName: String,
    eventDate: Date,
    eventTime: String,
    location: String,
    category: String,
    ticketPrice: Number,
    totalSeats: Number,
    description: String,
    status: {
        type: String,
        enum: ['Active', 'InActive'],
    },
    eventImage: String
}, {
    timestamps: true
});

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, path.join(__dirname, "..", "public", "assets", 'uploads'));
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + "-" + file.originalname);
    }
});

eventSchema.statics.uploadImage = multer({ storage }).single('eventImage');

eventSchema.statics.imagePath = '/assets/uploads';

module.exports = mongoose.model('Event', eventSchema);