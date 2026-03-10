const express = require('express')
const app = express();
const path = require("path");
const port = 8080;
app.set("view engine", "ejs");
app.listen(port, () => {
    console.log(`server is listening ${port}`);

});
app.get("/", (req, res) => {
    res.render("Home.ejs")
    // res.send("requst  recieved");
})
app.get("/dies",(req,res)=>{
    let diecno= Math.floor(Math.random()*6)+1;
    res.render("diceroll.ejs",{diecno});
})


app.use(express.static(path.join(__dirname,"public")));
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));

app.get("/ig/:username",(req,res)=>{
    let {username}= req.params;
    // let followers=["ritik","sashvat","vishal","anuj"]
    const intradata =require("./data.json");
    const data=intradata[username];
    // console.log(data);
 if(data){
      res.render("insta.ejs",{data});
 }
 else{
    res.render("error.ejs");
 }
  
})