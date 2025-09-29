const express = require("express");
const router = express.Router();
const User = require('../models/usermodels')




// CRUD Operation

// read route
 router.get('/users', async (req, res)=>{
 try{
     const users = await User.find();
  res.status(200).json(users);
 } catch(err){
    res.status(500).json({success:false,message:err.message})
 }
 })

 //create User

 router.post('/user', async(req, res) =>{
   try{
     const {name, email, age } = req.body;
    const newUser = new User({name, email, age});
    await newUser.save();
    res.status(200).json({
      message:true,
      user:newUser
    })
   }catch(err){
    res.status(500).json({success:false, message:err.message})
   }
 })

 router.put('/user/:id',async (req, res)=>{
  const {id} = req.params;
  const {name, email, age} = req.body;

  try{

    const updatedUser = await User.findByIdAndUpdate(id, {name, email , age},  { new: true, runValidators: true })
    if(!updatedUser){
      res.json({message:"User Not Found"})
    }
    res.status(200).json({success:true, message:updatedUser})

  }catch(err){
    res.status(500).json({success:false, message:err.message})
  }
 })

 router.delete('/user/:id', async(req, res)=>{
   const {id} = req.params;

   try{
    const deletedUser =await User.findByIdAndDelete(id)
    if(!deletedUser){
      res.status(500).json({success:false, message:"user Not Found"})
    }
    res.status(200).json({success:true, user: deletedUser})
   }catch(err){
    res.status(500).json({success:false, message:err.message })
   }
 })






module.exports = router;