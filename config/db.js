const mongoose = require('mongoose')

mongoose.connect('mongodb://localhost:27017/eventManagement')
.then(() => {
    console.log("Database Connected Successfully");
})
.catch((err) => {
    console.log(err);
    console.log("Error to connect Database");
})