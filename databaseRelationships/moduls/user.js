const mongoose = require("mongoose");
const Schema = mongoose.Schema;
main()
    .then(() => console.log("connection successful...."))
    .catch(err => console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/relationshipDemo');
}
 // ye hamne schema defina kiya hai


const userSchema = new Schema({
    username: String,
    addresses: [{
        _id:false,
        location: String,
        city: String,
    }]
});


// now create module

const User=mongoose.model("user",userSchema);

const allusers=async ()=>{
//     let user1= new User({
//         username:"abhishek",
//     addresses:[
//         {
//             location:"123B beker town",
//             city:"London"
//         },
//         {
//              location:"123B baker street",
//             city:"london"
//         }
//     ]
//     })  
//    let result= await user1.save();
//     console.log(result);
       let data=await User.find()
       console.log(data)
};
allusers();

