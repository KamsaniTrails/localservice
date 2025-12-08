import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const router = express.Router();
const JWT_SECRET = "MY_SECRET_KEY";

// REGISTER
router.post("/register", async (req, res) => {
  try {
    const { name,email,password,role } = req.body;
    const exist = await User.findOne({ email });
    if(exist) return res.status(400).json({message:"Email already exists"});

    const hash = await bcrypt.hash(password,10);
    const user = new User({name,email,password:hash,role});
    await user.save();

    res.json({message:"Account Created Successfully"});
  } catch(err){
    res.status(500).json(err);
  }
});

// LOGIN
router.post("/login", async(req,res)=>{
  try{
    const {email,password}=req.body;
    const user = await User.findOne({ email });

    if(!user) return res.status(400).json({message:"User Not Found"});
    const match = await bcrypt.compare(password,user.password);
    if(!match) return res.status(400).json({message:"Wrong Password"});

    const token = jwt.sign({id:user._id,role:user.role},JWT_SECRET,{expiresIn:"2d"});

    res.json({
      message:"Login Success",
      token,
      name:user.name,
      role: user.role
    });
  } catch(err){
    res.status(500).json(err);
  }
});

export default router;
