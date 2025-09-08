const express = require("express");
const Course = require("../models/Course");

const router = express.Router();

router.get("/", async(req,res)=>{
    const courses = await Course.find().populate("teacher").populate("students");
    res.json(courses); 
});

router.post("/add", async(req,res)=>{
    try{
        const {title, description, teacher} = req.body;

        const course = new Course({title, description, teacher});
        await course.save();

        res.json(course);

    }catch(err){
        res.status(400).json({error: err.message});
    }
});

router.post("/:id/register", async (req,res)=>{
    try{
        const {studentId} = req.body;
        const course = await Course.findById(req.params.id);

        if(!course.students.includes(studentId)){
            course.students.push(studentId);
            await course.save();
        }
        res.json({message:"Student Registered" , course});
    }catch(err){
       res.status(400).json({error: err.message}); 
    }
});

module.exports = router;