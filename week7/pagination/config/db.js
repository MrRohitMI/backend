const mongoose = require("mongoose");
require("dotenv").config();

const mongoURI = process.env.MONGO_URI;
async function connectDb(){
    await mongoose.connect(mongoURI);
    console.log("db connected succesfully")
}

module.exports = connectDb