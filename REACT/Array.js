let student={
    name:"ritik",
    print:function(newname){
        
        console.log(this.name=newname)
    }
}
const stu=student.print;
stu.apply(student,["arya"])


// let student={
//     name:"ritik",
//     print:function(newname){
        
//         console.log(this.name=newname)
//     }
// }
// const stu=student.print;
//  const greet=stu.bind(student,"arya")
//  greet();





