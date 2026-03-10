const mongoose = require("mongoose");
const Schema = mongoose.Schema;
main()
    .then(() => console.log("connection successful...."))
    .catch(err => console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/relationshipDemo');
}


const orderSchema = new Schema({
    item: String,
    price: Number
})

const customerSchema = new Schema({
    name: String,
    orders: [{ type: Schema.Types.ObjectId, ref: "Order" }]
});

customerSchema.post("findOneAndDelete", async (Customer)=>{
    if(Customer.orders.length){
      let del= await Order.deleteMany({_id:{$in:Customer.orders}})
      console.log(del)
    }
})

const Order = mongoose.model("Order", orderSchema);
const Customer = mongoose.model("Customer", customerSchema);

const addCustomer = async () => {
    // let cust1 = new Customer({
    //     name: "rocky"
    // });

    // let order1 = await Order.findOne({ item: "Biskit" });
    // let order2 = await Order.findOne({ item: "Chips" });
    // let order3 = await Order.findOne({ item: "Choclate" });
    // cust1.orders.push(order1);
    // cust1.orders.push(order2);
    // cust1.orders.push(order3);

    // await cust1.save()

    
    

    // const result =await Customer.find({});
    // console.log(result)

}
addCustomer();

// const allOrder= async ()=>{
//     let result=await Order.insertMany([
//         {item:"Biskit",price:10},
//         {item:"Choclate",price:50},
//         {item:"Chips",price:30},
//         {item:"nammkin",price:25}
//      ]);
//      console.log(result)
// }
// allOrder();

const dellcus= async ()=>{
    let del= await Customer.findByIdAndDelete("68cfaa2ea0f5355104d5575c");
    console.log(del)
}
dellcus();