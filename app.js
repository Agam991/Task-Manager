const express = require('express')
const app = express()
const connectDB = require('./db/connect')
const tasks = require('./router/tasks')
require('dotenv').config()

//middleware
app.use(express.json()) //json middleware is used to parse the incoming request body as JSON. It allows the server to understand and process JSON data sent in the request body. This is important for handling requests that contain JSON data, such as POST or PUT requests, where the client sends data to the server in JSON format. By using this middleware, the server can easily access and manipulate the data sent by the client in a structured way.
app.use(express.static('./public')) //this will serve the static files from the public folder. It will look for the index.html file in the public folder and serve it when the root route is accessed.  
app.use('/api/v1/tasks', tasks) //this will use the tasks router for all the routes starting with /api/v1/tasks. It will forward the requests to the tasks router and handle them accordingly.

const port = 5000;
const start = async() => { //start function is so that, first we connect to DB, then connect to server
    try{
        await connectDB(process.env.MONGO_URL)   //this will connect to the MongoDB database using the connection string provided in the environment variable MONGO_URL. It will wait for the connection to be established before proceeding to start the server. If the connection is successful, it will log a message indicating that the database is connected. If there is an error during the connection, it will throw an error and log it to the console.
        app.listen(port, console.log(`Server is listening on port ${port}....`)) //this will start the server and listen for incoming requests on the specified port (5000). It will log a message indicating that the server is running and listening on the specified port. If there is an error while starting the server, it will throw an error and log it to the console.
    }
    catch(error){
        console.log(error)
    }
}

start()