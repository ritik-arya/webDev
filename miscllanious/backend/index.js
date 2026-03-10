const express = require('express');
const app=express();
const port=8080;

app.use(express.urlencoded({extended:true}));// this fo post data from form
app.use(express.json())

app.listen(port,()=>{
    console.log(`server is listening ${port}`);
})

app.get("/register",(req,res)=>{
   const {user,pass}= req.query;
    res.send(`Standerd GET responce @${user}`);
})
app.post("/register",(req,res)=>{
   const {user,pass}=req.body;
   
    res.send(`Standerd POST responce @${user}`);
})