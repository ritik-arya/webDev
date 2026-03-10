
// mouse out

// let box=document.querySelector('#box');
//   box.addEventListener("mouseup",(event)=>{
//     // box.style.backgroundColor="blue"
//     box.classList.add("black")
//     console.dir(event)
//   })


//scroll


// let box=document.querySelector('#box');
//   box.addEventListener("scroll",(event)=>{
//     // box.style.backgroundColor="blue"
//     // box.classList.add("black")
//     console.log("page is scroll")
//   })
//Keydown


// let input=document.querySelector("#text")
// //   input.addEventListener("keydown", (e) => {
// //   console.log("Key Down: " + e.key);
// //   console.log("Key Code: " + e.code);
// // });

//load



// input.addEventListener("load", function() {
//   console.log("Page fully loaded!");
// });
// let img=document.querySelector("img")
// img.addEventListener("mouseout",(e)=>{
//     img.style.height="100px"
//     img.style.width="100px"
//     console.log("Image is uploaded");
// })


//Q2

// let body=document.querySelector("body")
// let btn=document.createElement("button")
// btn.innerText="click me!"
// body.append(btn)

// //now, we attached to addEventListener
// btn.addEventListener("dblclick",(e)=>{
//     btn.style.backgroundColor="Green"

//     console.log(e)
// })


//Q3

// let body=document.querySelector("body")
// let input=document.createElement("input");
// input.setAttribute("placeholder","username")
// body.append(input)


// input.addEventListener("keypress",(e)=>{
//     let h3=document.querySelector("h3")
//     console.log(e.key)
//     const key=e.key;
//       if((key >= "a" && key <= "z") ||
//       (key >= "A" && key <= "Z") ||
//       key === " " ||
//       key === "Backspace"){
//               h3.innerText=input.value;
//       }else{
//        e.preventDefault();
//       }
// })
