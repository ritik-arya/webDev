// this keyword
// let myinfo={
//     name:"ritik",
//     roll:38,
//     cgpa:8,
//     year:4,
//     getinfo(){
//          let Sgpa=this.cgpa;;
//          console.log(Sgpa);
//     }
    
// }
// // myinfo.getinfo();

// function getinfo(){
//     console.log(this)
// } //ye by default window ke object ko coll kar rahi hai
 

// try & catch
// console.log("hello")
// let a=45;
// try{
//     console.log(a)
// }catch{
//     console.log(" a is not definnd");
// }

// Arrow Function
// const mul=(a,b)=>{
//     console.log(a*b);
// };



// setTimeout
//   console.log("hii Ritik");

// setTimeout( ()=>{
//     console.log("Welcome to my Page.");
// },4000)  //4000ms

//   console.log("whatsup");



// setInterval
// let id=setInterval(()=>{
//     console.log("hii there!");

// },2000);
// let id2=setInterval(()=>{
//     console.log("hii here!");

// },3000);

// clearInterval(id) // stop the repeattion
// clearInterval(id2)



// this with arrow function
  const student={
    name:"ritik",
    marks:56,
    prop:this,
    getName:function(){
        console.log(this);
        return student.name;// student is globle scope  this hoga
    },
    getmarks:()=>{
        console.log(this);
        return student.marks;//parant ka this hoga --window ki scope
    },
    getIngo1:function(){
        setTimeout(() => {
            console.log(this);
            
        },2000);//  ye hai mera parant scope like student ka this
    },
    getIngo2:function(){
        setTimeout(function(){
            console.log(this);
              },2000); // yaha hamara window ka this hoga becouse yaha window call laga raha hai in simple function me.
              
    }
    
  } 

