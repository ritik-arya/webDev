const express = require("express");
const app = express();
const path = require("path");
const methodOverride = require("method-override");
const chat = require("./moduls/chat.js")
const ExpressError = require("./ExpressError.js")


app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));
// data ko parse karne ke liye hame es chij ki jarurat padti hai jo data aat hai 
//from the form se
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
const mongoose = require('mongoose');
main()
    .then((data) => {
        console.log("Connection successfull");
    }).catch(err => console.log(err));
async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/fakeWhatsapp');
}
app.get("/", (req, res) => {
    res.send("server is working..")
})
app.get("/chats", async (req, res) => {
    let chats = await chat.find();
    res.render("showUser.ejs", { chats });
})

//new route
app.get("/chats/New", (req, res) => {
    // throw new ExpressError(403,"page not found");
    res.render("newChat.ejs");
})

function asyncWrap(fn){
    return function(req,res,next){
        fn(req,res,next).catch((err)=>next(err));
    }
}
// send or recieve messages
app.post("/chats", asyncWrap(async(req, res, next) => {  
        let { from, to, msg } = req.body;
        let newChat = new chat({
            form: from,
            to: to,
            msg: msg,
            create_as: new Date()
        })
       await newChat.save()
        res.redirect("/chats");
}))
// edit Route

app.get("/chats/:id/edit", async (req, res) => {
    let { id } = req.params;
    let chats = await chat.findById(id)
    res.render("edit.ejs", { chats })

})

//show id
app.get("/chats/:id",asyncWrap( async (req, res, next) => {
    let { id } = req.params;
    let chats = await chat.findById(id)
    if (!chats) {
        return next(new ExpressError(403, "chat not found"))
    }
    res.render("show.ejs", { chats })

}))


//update route

app.put("/chats/:id", asyncWrap(async (req, res) => {
    let { id } = req.params;
    let { msg: newMsg } = req.body;
    await chat.findByIdAndUpdate(id,
        { msg: newMsg, create_as: new Date() },
        { runValidators: true, new: true })

    res.redirect("/chats");

}))

app.delete("/chats/:id",asyncWrap( async (req, res) => {
    let { id } = req.params;
    await chat.findByIdAndDelete(id);
    res.redirect("/chats");


}));

app.use((err,req,res,next)=>{
    console.log(err.name);
    next(err);
    
})
//Error handler
app.use((err, req, res, next) => {
    let { status = 500, message = "error occured" } = err;
    res.status(status).send(message);
}) 


app.listen(8080, () => {
    console.log("Server is listen....")
})