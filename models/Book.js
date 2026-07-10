const mongoose=require("mongoose")

const bookSchema=new maongoose.Schema({
    title:{
        type:String,
        required:[true,"Book title is required"],
        trim:true
    },
    author:{
        type:String,
        required:[true,"Author name is required"],
        trim:true
    },

    desription:{
        type:String,
        default:""
    },

    published_date:{
        type:Date
    }
},
{
    timestamp:true
}
);
const Book=mongoose.model("Book",bookSchema);

module.exports=Book;
