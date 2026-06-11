const express = require('express');
const route = express.Router();

const eventCtl = require('../controller/controller');
const Event = require('../models/eventModel');

const fs = require('fs'); 

// Home
route.get('/', async (req, res) => {
    const events = await Event.find();
    res.render('index', { events });
});

// Add page
route.get('/addEvent', eventCtl.addEventPage);

// Contact page
route.get('/contact', eventCtl.contactPage);

//Performer
route.get('/performer', eventCtl.performerPage);

//Blog Page
route.get('/blog', eventCtl.blogPage);

//Element Page
route.get('/element', eventCtl.elementPage);

// Insert event
route.post('/insertEvent', Event.uploadImage, eventCtl.insertEvent);

// View events
route.get('/viewEvent', eventCtl.viewEventPage);

route.get('/deleteEvent/:id', eventCtl.deleteEvent);

// Edit Page
route.get('/editEvent/:id', eventCtl.editEventPage);

// Update Event
route.post('/updateEvent/:id', Event.uploadImage, eventCtl.updateEvent);

module.exports = route;
