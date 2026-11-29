const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
    userId: {type: mongoose.Schema.Types.ObjectId,ref: "users"},
    caption: {type:String,required: true},
    imageURL: {type:String,required: true},
    createdAt: {type: Date}
}, {timestamps : true}
)

module.exports = mongoose.model("post",postSchema)