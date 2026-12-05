const Task = require('../models/task')
const asyncWrapper = require('../middleware/async')
const {createCustomError} = require('../errors/custom-error')

const getAllTasks = asyncWrapper(async (req,res)=>{  //code with wrapper. 

    const tasks = await Task.find({})
    res.status(200).json({tasks, amount: tasks.length}) 
})

// const getAllTasks = async (req,res)=>{   //code without wrapper
//     try{ 
//         const tasks = await Task.find({})
//         res.status(200).json({tasks, amount: tasks.length}) 
//     } catch(error){
//         res.status(500).json({message: error.message}) 
//     }
// }

const createTasks = asyncWrapper(async (req,res,next)=>{
    const {name} = req.body
    if(!name){
        return next(createCustomError('Must provide name', 400))
    }
    const task = await Task.create(req.body) 
    res.status(201).json({task}) 
})

const getTask = asyncWrapper(async (req,res,next)=>{

    const task = await Task.findById(req.params.id) 
    if(!task) { 
        return next(createCustomError(`No task with id: ${req.params.id}`, 404))
        // return res.status(404).json({message: `No task with id: ${req.params.id}`}) //code without customError
    }
    res.status(200).json({task}) 
})

const updateTask = asyncWrapper(async (req,res,next)=>{

    const task = await Task.findByIdAndUpdate(req.params.id, req.body, {new: true, runValidators: true}) //this will find a task document by its id and update it with the data from the request body. The {new: true} option will return the updated document, and {runValidators: true} will run the validation rules defined in the schema.
    if(!task) {
        return next(createCustomError(`No task with id: ${req.params.id}`, 404))
    }
    res.status(200).json({task})
})

const deleteTask = asyncWrapper(async (req,res,next)=>{

    const task = await Task.findByIdAndDelete(req.params.id) 
    if(!task) {
        return next(createCustomError(`No task with id: ${req.params.id}`, 404))
    }
    res.status(200).json({message: `Task deleted successfully`})
})

module.exports = {
    getAllTasks,
    createTasks,
    getTask,
    updateTask,
    deleteTask,
}
