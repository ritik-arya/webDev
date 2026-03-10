const mongoose = require("mongoose");
const Schema = mongoose.Schema;
main()
    .then(() => console.log("connection successful...."))
    .catch(err => console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/relationshipDemo');
}


const userSchema = new Schema({
    username: String,
    email: String
})
const postSchema=new Schema({
     content:String,
     likes:Number,
     user: {
        type:Schema.Types.ObjectId, ref:"User"
     }
});

const User=mongoose.model("User",userSchema);
const Post=mongoose.model("Post",postSchema);

// const  addData=async ()=>{
//     let user1= await User.findOne({username: "Ritik Arya",})

//     let post1=new Post({
//         content:"kya hal hai bhai",
//         likes:15
//     })
//     post1.user=user1; // yaha par sirf ye _id key lega 

// //    let adduser1= await user1.save()
//    let addpost1= await post1.save()
//    console.log(user1);
//    console.log(addpost1);
// }
// addData();

const showpost= async()=>{
    let allpost= await Post.find({}).populate("user","username")
    console.log(allpost)
}
showpost()