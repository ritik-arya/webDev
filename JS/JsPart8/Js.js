// let arr=[65,76,83,59,39,30,93,75,374,4,90];


// arr.forEach(function(element) {
//     console.log(element);

// });



// let array =[{
//     name:"ritik",
//     marks:96,
// },{
//     name:"Anuj",
//     marks:84,
// },{
//     name:"Sasvat",
//     marks:90,
// }]
// array.forEach(element => {
//     console.log(element.marks);
// });




// map function try
//      
//  let sum=arr.map( function(element){
//     return element;
//  })



//  let Gpa= array.map( (element)=>{
//     return element.marks/10;
// })
// console.log(Gpa);


// let ans= arr.filter((ele)=>{
//     return ele %2 === 0;
//     // return ele>60 && ele<75;
// })
// console.log(ans)

// let ar=[4,6,8,10,12,14,1]
// let res= ar .every((ele)=>{
//     return ele%2==0;
//   })

// console.log(ar.every((ele)=> (ele%2==0)))


// reduce funtuon


// let arr =[4,7,9,2,8,5,3,9];

// let varresult=arr.reduce((res,ele)=>{
//     console.log(res);
//    return res+ele;
// });
// console.log(varresult)


//practice Q  ki hamare array me jo sabse maximum nums hai use print kar de bhai


// let arr = [5, 7, 4, 2, 9, 8, 1, 2, 3];


// let max=arr.reduce((max,ele)=>
// {
//     if(ele>max){

//         return ele;
//     }else{
//         return max;
//     }

// });

// function getMin(arr) {
//     let min = arr.reduce((min, ele) => {
//         if (ele > min) {

//             return min;
//         } else {
//             return ele;
//         }

//     });
//     return min;
// }



// default parameter
//  function mul( a=3,b)
//  {
//     return a*b;
//  }
//  console.log(mul(4));



// console.log(... arr)
// let Odd=[1,3,5,7,9,11,13,15];
// let even=[2,4,6,8,10,12,14]

// console.log(...even,...Odd) // yaha object litarals jo hai yo order ko follow karte hai

// let data ={
//     id:"ritikkunar@gmail.com",
//     password:"abcd"
// }
// let datacopy={...data,ids:234}

// let nums=[1,2,3,4,5,6,7];
// let obj1={...nums}
// let str="Ritik Arya";
// let obj2={...str}


// Rest 
// function sum(...args){
//     return args.reduce((res,ele)=>(res+ele));
// }
// console.log(sum(2,4,5,7,8,9));


// function min(a,f,h,k){
//     console.log(arguments);

// }
// min(3,5,7,9)


//Destructuring 

//In array


// let Stuname=["ritik","rocky","rajesh","ramesh","mukesh"];
// // player /winner ka name

// let [winner,runnerup,...other]=Stuname;
// console.log(winner,runnerup);
// console.log(...other);//by the concept of rest

// Destrcturing in Object


// let student={
//     name:"ritik",
//     Pass:"wkmb",
//     city:"Lucknow",
//     email:"Ritik@gmail.com",
//     userName:"riti-arya",

// }

// let {Pass:password, userName:user ,city:locations}=student;


