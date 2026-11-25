// Issue: Node.js was using a DNS server that couldn't resolve MongoDB Atlas server addresses, so the database connection failed.
const dns = require('dns'); 
dns.setServers(['8.8.8.8', '8.8.4.4']);

const mongoose = require('mongoose');

// .env file contains connectionString. so no need to mention it here
const connectDB = (url) => {  //this function will connect to the MongoDB database using the connection string provided in the url parameter.
  return mongoose.connect(url) //this will return a promise that resolves when the connection is successful and rejects when there is an error.
}

module.exports = connectDB