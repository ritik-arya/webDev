let arr=[65,76,83,59,39,30,93,75,374,4,90];


// arr.forEach(function(element) {
//     console.log(element);
    
// });



let array =[{
    name:"ritik",
    marks:46,
},{
    name:"Anuj",
    marks:44,
},{
    name:"Sasvat",
    marks:50,
}]
// array.forEach(element => {
//     console.log(element.marks);
// });

let Gpa= array.map( (element)=>{
    return element.marks/10;
})
console.log(Gpa);


// map function try
//      let len=0;
//  let sum=arr.map( function(element){
//     return element;
//  })
 