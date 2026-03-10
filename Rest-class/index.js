const express = require("express");
const app = express();
const port = 8080;

const { v4: uuidv4 } = require('uuid');
const methodOverride=require("method-override")
app.use(methodOverride("_method"));




app.use(express.urlencoded(({ extended: true }))); // yaha jo url data hoga usko samjhane ke liye use kiya gaya hai
app.use(express.json());// if the data in the form of json data then express understood...
const path = require("path");
app.set("view engine", "ejs");// ye views ke folder me ejs filr=e ko exicute karne kr liye hai
app.set("views", path.join(__dirname, "views")); //ye views ke liye hai
app.use(express.static(path.join(__dirname, "public")));// ye public folder ke liye hai

app.listen(port, () => {
    console.log("server is listening...");// ye server ko start kiya hai
})
let posts = [
    {
        id: uuidv4(),
        username: "Ritik",
        content: "Hey i am ritik ,i have complete web devlopment course"
    },
    {
        id: uuidv4(),
        username: "Rakesh",
        content: "Hey i am Rakesh ,i have complete cyber security course"
    },
    {
        id: uuidv4(),
        username: "sudheer",
        content: "Hey i am sudheer,i have complete python course"
    },
    {
        id: uuidv4(),
        username: "Snajy",
        content: "Hey i am sanjay ,i have complete DSA course"
    }
]

app.get("/posts", (req, res) => {
    res.render("index.ejs", { posts })
})
app.get("/posts/new", (req, res) => {
    res.render("new.ejs");
})


app.post("/posts", (req, res) => {
    let { username, content } = req.body;
    let id = uuidv4();
    posts.push({ id, username, content });
    res.redirect("/posts");
});
app.get("/posts/:id", (req, res) => {
    let { id } = req.params;
    let post = posts.find((p) => id === p.id);
    res.render("show.ejs", { post })
});
app.patch("/posts/:id", (req, res) => {
    let { id } = req.params;
    let newcontent = req.body.content;
    let post = posts.find((p) => id === p.id);
    post.content = newcontent;
    
   res.redirect("/posts")
})
app.get("/posts/:id/edit", (req, res) => {
    let { id } = req.params;
    let post = posts.find((p) => id === p.id);
    res.render("edit.ejs",{post});
})
app.delete("/posts/:id",(req,res)=>{
     let { id } = req.params;
      posts = posts.filter((p) => id !== p.id);
   
     res.redirect("/posts");
     
})