const User = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const JWT_SECRET = "mysecretkey";

// signup
exports.signup = async (req,res) =>{
    try{
        const {name, email, password, role, age} = req.body;
        const existingUser = await User.findOne({email});
        if(existingUser) return res.status(400).json({message: "User already Exist"});

        const hashedPassword = await bcrypt.hash(password,10);

        const newUser = new User({name, email, password:hashedPassword, role, age});
        await newUser.save();

        res.json({message: "Signup successfull✅"});
    } catch(err){
        res.status(500).json({err:err.message});
    }
};

// login
exports.login = async (req,res) =>{
    try{
        const {email,password} = req.body;

        const user = await User.findOne({email});
        if(!user) return res.status(400).json({message:"User not found"});

        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch) return res.status(400).json({message:"Invalid credentials"});

        const token = jwt.sign({
            id: user._id, role:user.role},JWT_SECRET,{ expiresIn: "24h"}
        );

        res.json({message:"Login Successfull ✅", token, user});
    }catch(err){
        res.status(500).json({err:err.message});
    }
};