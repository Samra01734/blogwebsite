const mongoose=require("mongoose")

const userSchema= new mongoose.Schema({
    username:{
        type:String,
        required:true,
        Unique:true,
    },
    email:{
     type:String,
     required:true,
    Unique:true,       
    },
    password:{
                type:String,
        required:true,
        Unique:true,
    },
    profilePic:{
     type:String,
     default:"",
    },

},{timestamps:true}
);
module.exports=mongoose.model("User",userSchema);