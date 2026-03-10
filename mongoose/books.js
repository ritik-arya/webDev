const mongoose = require('mongoose');
// ye hamne mongo DB ko connect kiya hai  
async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/Amazon');
}

main()
    .then(() => { console.log("Successfully connect ....") })
    .catch((err) => { console.log(err) })

const bookschema=mongoose.Schema({
    title:{
        type:String,
        required:true,
        maxLenngth:20
    },
    author:{
        type:String
        
    },
    price:{
        type:Number,
        min:[1,"price is too low for seling"]
    },
    category:{
        type:String,
        enum:["economics","Fiction","Non-fiction"]
    }
})

const Book= mongoose.model("Book",bookschema);

const book3= new Book({
    title:"the boys",
    author:"k.k.rathor",
    price:-534,
    category:"economics"
})

book3.save().then((data)=>{
    console.log(data)
})
.catch((err)=>{
    console.log(err.errors.price.properties)
})


//  Book.find().then((data) => {
//       console.log(data);
// })
