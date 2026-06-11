require ('dotenv').config();
const express = require('express');
const app =express();
const mongoose = require('mongoose');

(async() => {

    try {
        await mongoose.connect(process.env.MONGO_UNI_TEST);
        console.log('Conectado a MongoDB');
    } catch (error){
        console.log(error);
    }
    
})()

//Rutas FrontEnd

app.use('/', express.static(path.resolve('views', 'home')));
app.use('/components', express.static(path.resolve('views', 'components')));

module.exports = app;