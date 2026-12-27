const mongoose = require("mongoose")

const dbconn = async () =>{
    await mongoose.connect(process.env.MONGODB_URI)    
    console.log("db connected")
}

module.exports = dbconn;