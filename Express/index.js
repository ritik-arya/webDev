const express = require('express')


const app=express();
 
const port=3000;
app.listen(port ,()=>{// eska kam hot hai ki sever side per jake request ko listen karna
    console.log(`app is listning ${port}`);
})
// app.use((req,res)=>{
// //    res.send({
// //     name:"ritik",
// //     class:"Btech"
// //    });
//    res.status(404).send('Sorry, we cannot find that!');
//     console.log("reqest accepted");
// }
// )


// app.get("/book",(req,res)=>{
//     res.send(" this is response of books");
    
// })
// app.get("/copy",(req,res)=>{
//     res.send(" this is response of copy");

// })
// app.get("/Assign",(req,res)=>{
//     res.send(" this is response of Assign");

// })
// app.post("/post",(req,res)=>{
//     res.send(" this is response for post");

// })

app.get("/search",(req,res)=>{
    const {q,price}=req.query
    res.send(`<h1>reqest recieved  ${q} and price ${price}</h1>`);
})