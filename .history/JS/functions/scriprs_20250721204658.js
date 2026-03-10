// function myName(){
//     console.log("Ritik");

// }
// myName();

// function rolldies(){
//     console.log(Math.floor(Math.random()*6)+1);
// }
// rolldies()
// rolldies()
// rolldies()


// function mydetaild( name ,age,gender){
//     console.log(`name is ${name} and ${age} gender ${gender}`);

// }
// mydetaild( "Ritik Arya",20,"male")




// function Avg( a,b,c){
//     console.log(`Average: ${(a+b+c)/3}`);

// }
// Avg(70,48,90)


// function table(n){
//     console.log(`table of :  ${n}`);
//     for( let i=1 ; i<=10; i++)
//     {
//         let t=n*i;
//        console.log(t);
//     }
// }
// table(1)


// function outerside(){
//     // fuction scope
//     let r=46;
//     let y=75;
//     function inner(){
//         //function scope
//         console.log(r);

//     }
//     inner();
//     return r+y;
// }

// console.log(outerside());
//fuctions expressions
// let sum=function(a,b){
//     return a+b;

// }
// console.log(sum(2,5))



// higher order function

// function muitiplegreet(func,count){
//     for( let i=1; i<=count; i++){
//         func();
//     }
// }

// let greet= function(){
//     console.log("Ritik Arya")
// }
// muitiplegreet(greet,3);




// function oddOreven(request) {
//     if (request == "odd") {

//         return function (n) {
//             console.log(!(n % 2 == 0));
//         };
//     }
//     else if (request == "even") {

//         return function (n) {
//             console.log((n % 2 == 0));
//         };
//     }
//     else {
//         console.log(" Wrong request! ")
//     }
// }
// let request = "odd";
// let func = oddOreven(request);
// console.log(func(55))


// define the methode
// const calcl={
//     Add:function(a,b){
//         return a+b;
//     },
//     Sub:function(a,b){
//         return a-b;
//     },
//     Mul:function(a,b){
//         return a+b;
//     },
//     Div:function(a,b){
//         return a/b;
//     }
// }
// console.log(calcl);
// calcl.Add(6,3);