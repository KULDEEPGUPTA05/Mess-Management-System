const express=require('express');
const { log } = require('node:console');
const mongoose=require('mongoose')
const path=require('path');
const { emit } = require('node:process');
const port =3020;
const app=express();
app.use(express.static(__dirname))
app.use(express.urlencoded({extended:true}))//middleware fun  

mongoose.connect('mongodb://127.0.0.1:27017/students');
const db= mongoose.connection;



db.once('open',()=>{
    console.log("mongodb connected sucessful");
    
})
//schema-structure of db
const userschema=new mongoose.Schema({
    firstname:String,
    lastname:String,
    email:String,
    password:String,
    confirm_password:String,
    gender:String,
    services:String
})
const Users = mongoose.model("data",userschema);
app.post('/services',(req,res)=>{
    const{}

})
app.post('/post',(req,res)=>{
    const {firstname,lastname,email,password,
        confirm_password,gender} = req.body

 const user = new Users({
    firstname,
    lastname,
    email,
    password,
    confirm_password,
    gender
 })
   user.save();
 console.log(user);
res.send("form Submit sucessful")
 
})

 app.get('/',(req,res)=>{
            res.sendFile(path.join(__dirname,'reg.html'))    

 })
  app.get('/',(req,res)=>{
            res.sendFile(path.join(__dirname,'services.html'))    

 })
 app.listen(port,()=>{
    console.log(`server started`);
    
 })