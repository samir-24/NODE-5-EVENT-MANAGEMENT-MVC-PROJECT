const Event = require('../models/eventModel');
const fs = require('fs');

module.exports.indexPage = (req, res) => {
    return res.render('index');
};

module.exports.addEventPage = (req, res) => {
    return res.render("addEvent");
};

module.exports.contactPage = (req, res) => {
    return res.render("contact");
};

module.exports.elementPage = (req, res) => {
    return res.render("element");
};

module.exports.performerPage = async (req, res) => {
    try {
        const events = await Event.find();
        return res.render("performer", { events });
    } catch (err) {
        console.log(err);
    }
};

module.exports.blogPage = (req, res) => {
    return res.render("blog");
};

module.exports.insertEvent = async (req, res) => {
    try {

        if (!req.file) {
            return res.send("Image is required");
        }

        const eventData = {
            eventName: req.body.eventName,
            organizerName: req.body.organizerName,
            eventDate: req.body.eventDate,
            eventTime: req.body.eventTime,
            location: req.body.location,
            category: req.body.category,
            ticketPrice: Number(req.body.ticketPrice),
            totalSeats: Number(req.body.totalSeats),
            description: req.body.description,
            status: req.body.status,
            eventImage: req.file.filename
        };

        const result = await Event.create(eventData);

        console.log("Event Saved in MongoDB:", result);

        return res.redirect('/viewEvent');

    } catch (err) {
        console.log(err);
    }
};

module.exports.viewEventPage = async (req, res) => {
    try {
        let allEvents = await Event.find().sort({ createdAt: -1 });

        return res.render('viewEvent', { allEvents });

    } catch (err) {
        console.log(err);
    }
};

module.exports.deleteEvent = async (req, res) => {
    try {
        const id = req.params.id;

        const singleEvent = await Event.findById(id);

        if (!singleEvent) {
            return res.send("Event not found");
        }

        const imagePath = "./public/assets/uploads/" + singleEvent.eventImage;

        if (singleEvent.eventImage && fs.existsSync(imagePath)) {
            fs.unlinkSync(imagePath);
            console.log("Image deleted successfully");
        } else {
            console.log("Image not found, skipping delete");
        }

        await Event.findByIdAndDelete(id);

        return res.redirect('/viewEvent');

    } catch (err) {
        console.log(err);
    }
};

module.exports.editEventPage = async (req, res) => {
    try {
        const id = req.params.id;

        const singleEvent = await Event.findById(id);

        if (!singleEvent) {
            return res.send("Event not found");
        }

        return res.render('editEvent', { event: singleEvent });

    } catch (err) {
        console.log(err);
    }
};

module.exports.updateEvent = async (req, res) => {
    try {

        const id = req.params.id;

        const oldEvent = await Event.findById(id);

        if (!oldEvent) {
            return res.send("Event not found");
        }

        let imageName = oldEvent.eventImage;

        if (req.file) {

            const imagePath = "./public/assets/uploads/" + oldEvent.eventImage;

            if (fs.existsSync(imagePath)) {
                fs.unlinkSync(imagePath);
            }

            imageName = req.file.filename;
        }

        await Event.findByIdAndUpdate(id, {
            eventName: req.body.eventName,
            organizerName: req.body.organizerName,
            eventDate: req.body.eventDate,
            eventTime: req.body.eventTime,
            location: req.body.location,
            category: req.body.category,
            ticketPrice: Number(req.body.ticketPrice),
            totalSeats: Number(req.body.totalSeats),
            description: req.body.description,
            status: req.body.status,
            eventImage: imageName
        });

        return res.redirect('/viewEvent');

    } catch (err) {
        console.log(err);
    }
};

