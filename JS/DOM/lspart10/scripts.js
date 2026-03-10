// let btns=document.querySelectorAll("button");
// // console.dir(btn)
// // btn.onclick= ()=>{
// //     console.log("click the btn");
// // }


// // function likee(){
// //     console.log("click the btn");
// // }
// // btn.onclick=likee;
// for(btn of btns){
//     btn.addEventListener('click',likee);
//     btn.addEventListener('dblclick',()=>(console.log("ritik clicked")));
//     btn.onmouseenter=touch;
// }


// function likee(){
//     console.log("clicking the btn ");
// }
// function touch(){
//     console.log("you touching the btn")
// }



//main code
let btn=document.querySelector('button')


btn.addEventListener("click",function(){
 let h3= document.querySelector("h3");
 let randomcolor=radomcolorgen();
  h3.innerText=randomcolor;
  let div=document.querySelector("div");
  div.style.backgroundColor=randomcolor;
  console.log(`color is updated ${randomcolor}`);

})

let div=document.querySelector("div")
div.addEventListener("mouseenter",function(){
    div.innerText="Mouse inter the box";
})


function radomcolorgen(){
    let red=Math.floor(Math.random() *255);
    let green=Math.floor(Math.random() *255);
    let blue=Math.floor(Math.random() *255);


    let color=`rgb(${red}, ${green}, ${blue})`;
    return color;
}
