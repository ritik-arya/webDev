const express = require("express");
const app = express();
const cookieParser = require('cookie-parser');
const session = require("express-session")
const flash = require("connect-flash")
const path = require("path")

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(session(
    {
        secret: "mysecretstring",
        resave: false,
        saveUninitialized: true
    }
))
app.use(flash())

app.get("/login", (req, res) => {
    let { name = "anonymous" } = req.query;
    req.session.name = name;
    if(name=== "anonymous"){
        req.flash("error","Error page!")
    }else{
         req.flash("success", "You are login")
    }
   
    res.redirect("/hi")

})
app.get("/hi", (req, res) => {
    res.locals.msgSuccess=req.flash("success");
    res.locals.msgError=req.flash("error");
    res.render("login.ejs", { name: req.session.name});
})


// app.use(cookieParser("secretcode"));
// app.get("/webcookies",(req,res)=>{
//     res.cookie("name","value",{signed:true});
//     res.cookie("madeIn","india",{signed: true});
//     res.send("Your cookie accepted");
// })

// app.get("/",(req,res)=>{
//     console.dir(req.cookies)
//     res.send("I'm root")
// })

// app.get("/",(req,res)=>{
//     if(req.session.count)
//         req.session.count++;
//     else
//         req.session.count=1;
//     res.send(`successfull request...${req.session.count}`)
// })
app.listen(8080, (req, res) => {
    console.log("Server is listening...")
})