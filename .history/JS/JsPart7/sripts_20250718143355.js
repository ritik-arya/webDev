// let n=prompt("Enter the value for squere: ");
//  const squere= (n)=> n*n;
//  console.log(squere (n));


// const id =setInterval( ()=> {
//     console.log(" Hello Would!");
// },2000)


// setTimeout( ()=>{
//     clearInterval(id);
// },10000);



//Assignment
//Q1
//   const arrayAvrage=(arr)=>{
//     let total=0;
//     for( let num of arr){
//         total+=num;
//     }
//     return total/addEventListener.length;
//   }
//   let arr=[50,55,56,58,60,66];
//   console.log(Math.floor(arrayAvrage(arr)));

  //Q2
// const isEven= (n)=> (n%2==0);
// console.log(isEven(6));


//Q3
// const object={
//     message:"heelo Would!",
//     logmassege(){
//         console.log(this.message);
//     }

// }
// setTimeout(object.logmassege,1000);
// Ans is : Undefind becouse    function call to the window


//Q4
let length=4;
function callback(){
    console.log(this.length);
}
const object={
    length:5,
    methed(callback){
        callback();
    }
}
let fu=object.methed(callback,1,2);
console.log(callback)