const express = require("express")
const app = express();
const expressError=require("./expressError")

const tokenCheck = (req, res, next) => {
    let { token } = req.query;
    if (token === "givenaccess") {
        next()
    }
    throw  new expressError( 401,"Access Dinied");

}

app.get("/api", tokenCheck, (req, res) => {
    res.send("tu kon hai be");
})

app.get("/err",(req,res)=>{
   ritik=ritk
  
})
app.get("/admin",(req,res)=>{

    throw new expressError(403,"Access to admin a forbidden");
})
app.use((err,req,res,next)=>{
    // res.send(err)

    let {status=500,message="Some err Occures"}=err;
    res.status(status).send(message);

})

// app.get("/random", (req, res) => {
//     res.send("Yes , i'random");
// })

app.listen(8080, () => {
    console.log("Sever is start at 8080...")
})