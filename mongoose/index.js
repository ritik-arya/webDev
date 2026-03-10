const mongoose = require('mongoose');
// ye hamne mongo DB ko connect kiya hai  
async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/test');
}

main()
    .then(() => { console.log("Successfully connect ....") })
    .catch((err) => { console.log(err) })

// ye hamne "user" ke collection ke formate ko difine kiya hai
const Userschema = new mongoose.Schema({
    name: String,
    email: String,
    age: Number
})

// ye hamne module create kiya hua taki ham data ko insert kar sake


const User = mongoose.model("User", Userschema);

// User.insertMany([
//     {
//         name: "Govind",
//         email: "govind@gmail.com",
//         age: 18
//     },
//     {
//         name: "Sandeep",
//         email: "sandeep384@gmail.com",
//         age: "24"
//     },
//     {
//         name: "Gulab",
//         email: "Gulab64@gmail.com",
//         age: "20"
//     }
// ])

// user3.save()
//   .then((res) => {
//     console.log(res);
//    }).catch((err) => {
//     console.log(err);
// })




// User.findById('68b2d0578065952e8d973e63').then((data) => {
//       console.log(data);
// })
//Updation
// User.updateOne({age:20},{age:25}).then((data)=>{
//     console.log(data);
// })
// User.updateMany({age:{$gt:20}},{age:25}).then((data)=>{
//     console.log(data);
// })


// User.findOneAndUpdate({name:"Gulab"},{name:"ragnar"},{new:true}).then((data)=>{
//     console.log(data);
// })

// User.findByIdAndUpdate('68b2d038bcf1cfc82c99c908',{age:45},{new:true}).then((data)=>{
//     console.log(data);
// })

// User.deleteMany({_id:['68b2cedb12cb020401f34bef','68b2cfdd71f9415ad4332a2e']}).then((data)=>{
//     console.log(data)
// })


// User.findByIdAndDelete('68b2d0578065952e8d973e63').then((data)=>{
//     console.log(data)
// })
User.findOneAndDelete({name:"Sandeep"},{new:true}).then((data)=>{
    console.log(data)
})
