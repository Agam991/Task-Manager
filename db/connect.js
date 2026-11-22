// Issue: Node.js was using a DNS server that couldn't resolve MongoDB Atlas server addresses, so the database connection failed.
const dns = require('dns'); 
dns.setServers(['8.8.8.8', '8.8.4.4']);

const mongoose = require('mongoose');

// .env file contains connectionString. so no need to mention it here
const connectDB = (url) => {
  return mongoose.connect(url)
}

module.exports = connectDB