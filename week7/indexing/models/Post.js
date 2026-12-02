const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
    userId:{type: mongoose.Schema.Types.ObjectId, ref:"users"},
    caption: {type: String, required:true},
    hashtags: {type: [String],required: true},
    status: {type:String, required: true},
    likesCount: {type:Number,required: true},
    isDeleted: {type: Boolean, reuired: true},
    createdAt: {type: Date}
},{timestamps: true})

const Post = mongoose.model("posts",postSchema)
async function createIndexing(){
    // multikey indexing
    await Post.collection.createIndex({hashtags:1})

    // partial indexing
    await Post.collection.createIndex({createdAt:-1},{
        partialFilterExpression:{
            status:"published",
            isDeleted: false
        }
    })
}
createIndexing()
module.exports = Post