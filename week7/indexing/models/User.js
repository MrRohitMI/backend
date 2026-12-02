const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {type:String, required: true},
    email: {type:String, required: true,unique: true},
    gender: {type: String, required: true},
    city: {type: String,required: true},
    age:{type: Number,required: true},
    isActive: {type:Boolean, required: true},
    createdAt: {type: Date}
},{timestamps: true})

const User = mongoose.model("users",userSchema)

async function createIndexing() {
    // Single Indexing
    await User.collection.createIndex({city:1})

    // Compouns Indexing

    await User.collection.createIndex({city:1,gender:1})
}
createIndexing()
module.exports = User