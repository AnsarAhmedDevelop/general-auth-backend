const mongoose= require('mongoose');

const postSchema= new mongoose.Schema(
    {
        title: String,
        description:{
            type: String,
            required: true,            
        },
        author:{
            type: String,
            required: true
        }
    },
    {
        timestamps:true
    }
)

const postModel=mongoose.model("Post",postSchema);
module.exports=postModel;