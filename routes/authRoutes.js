const express=required("express")

const router=express.Router();

const {registerUser,loginUser}=require("../controllers/authController");


router.post("/register",registeUser);

router.post("/login",loginUser);

module.exports=router;