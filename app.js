const express = require('express')

const port = 8080;

require('./config/db');

const app = express();

app.set('view engine' , 'ejs');

app.use(express.urlencoded());

app.use(express.static('public'));

app.use('/',require('./routes/eventRoutes'));

app.listen(port ,(err) =>{
    if(err){
        console.log(err);
    }
    else{   
        console.log(`Server Running On Port ${port}`);
        console.log("http://localhost:8080");
    }
})