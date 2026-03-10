const mongoose = require('mongoose');
main()
    .then((data) => {
        console.log("Connection successfull");
    }).catch(err => console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/Whatsapp');
}

const chat = require("./moduls/chat.js");

// let allchat = [{
//     form: "rahul",
//     to: "ram",
//     msg: "iam rahul",
//     create_as: new Date()
// },
// {
//     form: "aman",
//     to: "sumit",
//     msg: "i am aman",
//     create_as: new Date()
// }, 
// {
//     form: "sumit",
//     to: "aman",
//     msg: "i am sumit",
//     create_as: new Date()
// }, 
// {
//     form: "sunil",
//     to: "abhisek",
//     msg: "i am sunil",
//     create_as: new Date()
// }, 
// {
//     form: "abhisek",
//     to: "sunil",
//     msg: "i am abhisek",
//     create_as: new Date()
// }];

// chat.insertMany(allchat)
// chat.deleteMany({});

let chat1= new chat({
    form: "rahul",
    to: "ram",
    msg: "iam rahul",
    create_as: new Date()
})

chat1.save().then((data)=>{
    console.log(data)
})
.catch((err)=>{
    console.timeLog(err)
})

