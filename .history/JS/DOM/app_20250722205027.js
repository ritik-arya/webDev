// let smallImge=document.getElementsByClassName("oldImg");
// for(let i=0; i<smallImge.length;i++)
// {
//     smallImge[i].src="assets/Spider man.jpeg"
//     console.dir(`image change on ${i}`);
// }



// Another selector method 
//like query selector


// console.dir(document.querySelector("p"));
// console.dir(document.querySelector("h1"));
// console.dir(document.querySelector("a"));
// console.dir(document.querySelectorAll("li"))

// let para= document.querySelector("p")
// console.dir(para.innerText);
// console.dir(para.innerHTML);
// console.dir(para.textContent);


// let links=document.querySelectorAll(".box a");
// console.dir(links)
// for(  i of links){
//     i.style.color="green";
// }

// for (let i=0; i<links.length; i++){
//          links[i].style.color="green";
// }


// let para=document.createElement("p");
// para.innertext="Hey i ma red"
// document.querySelector("body").append(para);
let para = document.createElement("p");
para.innerText = "Hey I am red";

let body=document.querySelector("body");
body.append(para)
para.classList.add("red");



let heading=document.createElement("h3")
heading.innerText="Hey I am blue h3"
body.append(heading);
heading.classList.add("blue")

let div=document.createElement("div")
body.append(div)
let Hed=document.createElement("h1")
Hed.innerText="I 'am in Div"
div.append(Hed);
let para1 = document.createElement("p");
para1.innerText="ME TOO"
div.append(para1);
div.style.border="2px solid black"
div.style.backgroundColor="2px solid black"
