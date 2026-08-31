const express = require('express');
const router = express.Router();
const User = require('../models/User');
const mongoose = require('mongoose');
const {body,validationResult } = require('express-validator');
const jwt =require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const jwtSecret="abcdefghijklmnopqrstuvwxyz!@#$" 
router.use(express.json()); // Ensure JSON parsing middleware is applied

router.post("/createuser",[
    body('email').isEmail(),
    body('name').isLength({min:5}),
    body('password','Incorrect Password').isLength({min:5})]
    ,async (req, res) => {
        const errors = validationResult(req);
        if(!errors.isEmpty()){
            return res.status(400).json({errors:errors.array()})
        }
        const salt=await bcrypt.genSalt(10);
        let secPassword= await bcrypt.hash(req.body.password,salt)

    try {
        // Ensure MongoDB connection is established before performing operations
        if (mongoose.connection.readyState !== 1) {
            await mongoose.connect('mongodb+srv://gofood:mern123@cluster0.cyctw5j.mongodb.net/gofoodmern', {
                useNewUrlParser: true,
                useUnifiedTopology: true,
                authSource: 'admin',
            });
        }

        await User.create({
            name: req.body.name,
            password: secPassword,
            email: req.body.email,
            location: req.body.location
        });

        res.json({ success: true });
    } catch (error) {
        console.error('Error creating user:', error);
        res.json({ success: false });
    } finally {
        // Close the Mongoose connection after performing operations
        mongoose.connection.close();
    }
});
router.post("/loginuser",[
    body('email').isEmail(),
    body('password','Incorrect Password').isLength({min:5})]
    ,async (req, res) => {
        const errors = validationResult(req);
        if(!errors.isEmpty()){
            return res.status(400).json({errors:errors.array()});
        
        }
    let email=req.body.email;

    try {
        // Ensure MongoDB connection is established before performing operations
        if (mongoose.connection.readyState !== 1) {
            await mongoose.connect('mongodb+srv://gofood:mern123@cluster0.cyctw5j.mongodb.net/gofoodmern', {
                useNewUrlParser: true,
                useUnifiedTopology: true,
                authSource: 'admin',
            });
        }
        let userData=await User.findOne({email});
        const pwdCompare=await bcrypt.compare(req.body.password,userData.password)
        
        if(!userData){
            return res.status(400).json({errors:"Try logging with correct credentials"})
        } 
        if(!pwdCompare){
            return res.status(400).json({errors:"Try logging with correct credentials"})
        }
        const data ={
            user:{
                id:userData.id
            }
        }
        const authToken =jwt.sign(data,jwtSecret)

       return res.json({ success: true,authToken:authToken })
    } catch (error) {
        console.error('Error creating user:', error);
        res.json({ success: false });
    } finally {
        // Close the Mongoose connection after performing operations
        mongoose.connection.close();
    }
});

module.exports = router;
