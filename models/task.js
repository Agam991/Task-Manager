const mongoose = require('mongoose')

const TaskSchema = new mongoose.Schema({  //mongoose.Schema is a constructor function that creates a new schema object for the Task model. It defines the structure of the documents in the Tasks collection in MongoDB.
    // name: String, 
    // completed: Boolean, //this is a shorthand way of defining the schema, but it does not provide any validation or default values for the fields. It is recommended to use the full syntax to define the schema.
    name: {
        type: String,
        required: [true, 'must provide name'], //this will ensure that the name field is required and if not provided, it will throw an error with the message 'must provide name'.
        trim: true, //this will remove any whitespace from the beginning and end of the name field.
        maxlength: [20, 'name can not be more than 20 characters'] //this will ensure that the name field is not more than 20 characters and if it is, it will throw an error with the message 'name can not be more than 20 characters'.
    },
    completed: {
        type: Boolean,
        default: false //this will set the default value of created task to false. //so it can be updated true later when the task is completed. 
    }
})  //only properties you setup in your schema will be passed on to the database. rest will be ignored.

module.exports = mongoose.model('Task', TaskSchema)

//mongoosejs/docs -> to learn more about mongoose and its features.