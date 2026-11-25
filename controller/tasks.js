const Task = require('../models/task')

const getAllTasks = async (req,res)=>{
    try{
        const tasks = await Task.find({}) //this will find all the tasks in the database and return them as an array of task documents. The empty object {} is used as a filter to find all documents in the collection.
        res.status(200).json({tasks})
    }
    catch(error){
        res.status(500).json({message: error.message})
    }
}

const createTasks = async (req,res)=>{
    try { //try catch block is used to handle any errors that may occur during the execution of the code inside the try block. If an error occurs, it will be caught in the catch block and an error response will be sent back to the client.
        const task = await Task.create(req.body) //this will create a new task document in the database using the data from the request body. It will also validate the data based on the schema defined in models/task.js.
        res.status(201).json({task}) //this will send a response with status code 201 (Created) and a JSON object containing the newly created task document. This will inform the client that the task was successfully created and provide the details of the created task.
    } catch (error) { 
        res.status(500).json({message: error.message}) //this will send a response with status code 500 (Internal Server Error) and a JSON object containing the error message. This will inform the client that an error occurred while processing the request.
    }
}

const getTask = async (req,res)=>{
    try {
        const task = await Task.findById(req.params.id) //this will find a task document in the database by its unique identifier (id) provided in the request parameters. It will return the task document if found, or null if not found.     
        if(!task) { //this will check if the task document was not found (i.e., task is null). If the task is not found, it will send a response with status code 404 (Not Found) and a JSON object containing a message indicating that no task was found with the provided id. This will inform the client that the requested resource does not exist.
            return res.status(404).json({message: `No task with id: ${req.params.id}`}) //this will send a response with status code 404 (Not Found) and a JSON object containing a message indicating that no task was found with the provided id. This will inform the client that the requested resource does not exist.
        }
        res.status(200).json({task}) 
    }catch (error) {
        res.status(500).json({message: error.message})
    }
}

const updateTask = async (req,res)=>{
    try {
        const task = await Task.findByIdAndUpdate(req.params.id, req.body, {new: true, runValidators: true}) //this will find a task document by its id and update it with the data from the request body. The {new: true} option will return the updated document, and {runValidators: true} will run the validation rules defined in the schema.
        if(!task) {
            return res.status(404).json({message: `No task with id: ${req.params.id}`})
        }
        res.status(200).json({task})
    } catch (error) {
        res.status(500).json({message: error.message})
    }
}

const deleteTask = async (req,res)=>{
    try {
        const task = await Task.findByIdAndDelete(req.params.id) //this will find a task document in the database by its unique identifier (id) provided in the request parameters and delete it. It will return the deleted task document if found and deleted, or null if not found.
        if(!task) {
            return res.status(404).json({message: `No task with id: ${req.params.id}`})
        }
        res.status(200).json({message: `Task deleted successfully`})
    } catch (error) {
        res.status(500).json({message: error.message})
    }
}

module.exports = {
    getAllTasks,
    createTasks,
    getTask,
    updateTask,
    deleteTask,
}