const express = require('express')
const app = express()
const connectDB = require('./db/connect')
const tasks = require('./router/tasks')
require('dotenv').config()

//middleware
app.use(express.json())

app.get('/hello', (req,res)=>{
    res.send('<h1> Task Manager App </h1>')
})

app.use('/api/v1/tasks', tasks)

const port = 5000;
const start = async() => { //start function is so that, first we connect to DB, then connect to server
    try{
        await connectDB(process.env.MONGO_URL)   //process.env , you can access var in file .env anywhere on string
        app.listen(port, console.log(`Server is listening on port ${port}....`))
    }
    catch(error){
        console.log(error)
    }
}

start()