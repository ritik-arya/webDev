// function one(){
//     return 1;
// }

// function two(){
//     return one()+one();
// }

// function three(){
//     let ans=two()+one();
//     console.log(ans);
// }
// three();




// callback Hell

// let h1 = document.querySelector("h1");


// function changeColor(color, delay, nextchangecolor) {
//     setTimeout(() => {
//         h1.style.color = color;
//         if (nextchangecolor) nextchangecolor();
//     }, delay)
// }


// changeColor("red", 1000, () => {
//     changeColor("green", 1000, () => {
//         changeColor("blue", 1000, () => {
//             changeColor("pink", 1000);
//         });
//     });
// });


// callback hell problem


// function savedData(Data, success, failer) {
//     let netwonrkconnection = Math.floor(Math.random() * 10);
//     if (netwonrkconnection > 5) {
//         success();
//     } else {
//         failer();
//     }
// }

// savedData("Ritik Arya",
//     () => {
//         console.log("success1: Your Data is Saved");

//         savedData("student",
//             () => {
//                 console.log("success2: Your Data is Saved");
//                 savedData("batch",
//                     () => {
//                         console.log("success3: Your Data is Saved");
//                     },
//                     () => {
//                         console.log("Faild!3: Your Data is not  Saved");
//                     });
//             },
//             () => {
//                 console.log("Faild!2: Your Data is not  Saved");
//             });
//     }
//     ,
//     () => {
//         console.log("Faild!1: Your Data is not  Saved");
//     }
// );


// Promisses  :- its reduce the callback hell problem

// and it is  optimise way

// function saveData(Data) {
//     return new Promise((resolve, reject) => {
//         let netwonrkconnection = Math.floor(Math.random() * 10) + 1;
//         if (netwonrkconnection > 5) {
//             resolve("Success: Data is saved"); // promises result
//         } else {
//             reject("failed: Data is not saved"); // promises result error
//         }

//     })
// }
// saveData("ritik")
//     .then((result) => {// this is Promises method()
//         console.log(" Data 1 is resolved")
//         console.log(result);
//         return saveData("Arya");
//     })
//     .then((result) => {
//         console.log(" Data 2 is resolved");
//         console.log(result);
//         return saveData("Student");
//     })
//     .then((result) => {
//         console.log(" Data 3 is resolved")
//         console.log(result);
//     })
//     .catch((error) => {// this is Promises method()
//         console.log(" Data is rejected")
//         console.log(error);
//     })




// Async Funtions


//  async function hello(){
//     throw" 404 page is not found"
//     return "hello"
// }
// hello()
//    .then((res)=>{
//    console.log(" function ids resolved")
//    console.log(res)
// })
// .catch((res)=>{
//     console.log("faild!");
//     console.log(res)
// })



//await keyword


// let h1 = document.querySelector("h1");


// function changeColor(color, delay) {
//     return new Promise((resolve, reject) => {


//         setTimeout(() => {
//             let netwonrkconnection = Math.floor(Math.random() * 5) + 1;
//             if (netwonrkconnection > 3) {
//                return  reject(" promisess rejectecd");
//             }
//             h1.style.color = color;
//             console.log("The coolor is :", color);
//             resolve("change color");
//         }, delay)
//     })
// }
// async function demo() {// the error handling method are like try and catch
//     try {
//         await changeColor("blue", 2000);
//         await changeColor("green", 2000);
//         await changeColor("yellow", 2000);
//         await changeColor("purple", 2000);
//     }

//     catch(e) {
//              console.log("error");
//           console.log (e)
//     }



//     let a = 5;
//     console.log(a);
// }

// demo();



