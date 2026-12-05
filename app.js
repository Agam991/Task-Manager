const express = require('express')
const app = express()
const connectDB = require('./db/connect')
const tasks = require('./router/tasks')
require('dotenv').config()
const notFound = require('./middleware/not-found') 
const errorHandler = require('./middleware/error-handler')

//middleware
app.use(express.json()) 
app.use(express.static('./public')) 
app.use('/api/v1/tasks', tasks) 
app.use(notFound) 
app.use(errorHandler)

const port = process.env.PORT || 5000;
const start = async() => { 
    try{
        await connectDB(process.env.MONGO_URL)  
        app.listen(port, console.log(`Server is listening on port ${port}....`)) 
    }
    catch(error){
        console.log(error)
    }
}

start()