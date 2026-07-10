const User=require("../models/User");

const bcrypt=require("bcryptjs");

const jwt=require("jsonwebtoken");

const registerUser=async(req,res)=>{
    try{

        const{name,email,password}=req.body;

        if(!name||!email||!password){
            return rea.status(400).json({
                success:false,
                message:"All fields are required."
            });
        }

        const existingUser=await User.findOne({email});
        if(existingUser){
            return res.status(400).json({
                success:false,
                message:"Email already register."
            });
        }

        const hashedPassword=await bcrypt.hash(password,10);

        const user=await User.create({
            name,
            email,
            password:hashedPassword
        });

        res.status(201).json({
            success:true,
            message:"Registation Successfully",
            user:{
                id:user._id,
                name:user.name,
                email:user.email
            }
        });
    }catch(error){
        res.status(500).json({
            success:false,
            message:"Registration Failed",
            error:error.message
        });
    }
};

const loginUser=async(req,res)=>{
    try{

        const{email,password}=req.body;

        const user=await User.findOne({email});
        if(!user){
            return res.status(401).json({
                success:false,
                message:"Invalid Email"
            });
        }

        const isPasswordCorrect=await bcrypt.compare(
            password,
            user.password
        );
        if(!isPasswordCorrect){
            return res.status(401).json({
                success:false,
                message:"Invalid Email or Password"
            });
        }

        const token=jwt.sign(
            {
                id:user._id,
                email:user.email
            },process.env.JWT_SECRET,{expiresIn:"1d"}
        );
        res.status(200).json({
            success:true,
            message:"Login Successfully",
            token,
            user:{
                id:user._id,
                name:user.name,
                email:user.email
            }
        });
    }catch (error){
        res.status(500).json({
            success:false,
            message:"Login Failed",
            error:error.message
        });
    }
};
module.exports={registerUser,loginUser};