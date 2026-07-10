const mongoose=require("mongoose")

const userSchema=new mongoose.Schema({
      name:{
        type:String,
        require:[true,"Name is required"],
        trim:true
      },

      email:{
        type:String,
        required:[true,"Email is required"],
        unique:true,
        lowercase:true,
        trim:true
      },

      password:{
        type:String,
        required:[true,"Password is reqiured"]
      }
},
{
    timestamps:true
}
);
const User=mongoose.model("User",userSchema);
module.exports=User;