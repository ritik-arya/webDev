//Q1

// function pass(arr){
//     let Square=arr.map((ele)=>(ele*ele));
//     console.log("Squere of element in array: ",Square);
//     let sum=arr.reduce((sum,ele)=>(sum+ele));
//      console.log(" Sum of element in Array: ",sum);
//      return sum/(arr.length);

// }

// let array=[56,78,59,60,67,68,60]
// console.log("Average: ",pass(array));


//Q2

// function New(arr){
//     let newarray=arr.map((ele)=>(ele+5))
//     return newarray;
// }
// let array=[5,10,15,20,25,30,35];

// console.log(New(array));

//Q3
// function New(arr){
//     let newarray=arr.map((ele)=>{
       
//         return ele.toUpperCase();
//     })
//     return newarray;
// }
// const  arr = ["apple", "banana", "cherry"]
// console.log(New(arr))

//Q4.
// function doubleandReturnargs(arr,...args){
//     const doubleargs= args.map((ele)=>(ele*2))
//     return [...arr,...doubleargs];
// }
// console.log(doubleandReturnargs([56,67,36,58,39],45,78))

// function mergeObject(obj1,obj2,...obj3){
//         return ({...obj1,...obj2,...obj3});
// }
// let obj1={
//     Name:"ritik",
//     id:"example"
// }

// let obj2={
//     roll:38
// }
// console.log(mergeObject(obj1,obj2,{city:"azamgarh"}))


