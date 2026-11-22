const express = require('express')
const router = express.Router();

const {getAllTasks, getTask, updateTask, deleteTask, createTasks} = require('../controller/tasks')

router.route('/').get(getAllTasks).post(createTasks)
router.route('/:id').patch(updateTask).delete(deleteTask).get(getTask)

module.exports = router