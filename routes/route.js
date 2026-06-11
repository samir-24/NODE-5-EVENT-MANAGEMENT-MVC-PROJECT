const express = require('express');

const route = express.Router();

const ctrl = require('../controller/controller');

route.get('/',ctrl.indexPage);

module.exports = route;