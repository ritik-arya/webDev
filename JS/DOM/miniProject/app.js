let input=document.querySelector("input")
let btn=document.querySelector("button");
let ul=document.querySelector("ul")


btn.addEventListener("click",()=>{

      let li=document.createElement("li")
      ul.appendChild(li)
      li.innerText=input.value;
       let dltbtn=document.createElement("button")
       dltbtn.innerText="Delete";
        dltbtn.setAttribute("class","delete")
       li.append(dltbtn);
       input.value=""
    
})
ul.addEventListener("click",(event)=>{
    console.log(event.target.parentElement);
    if(event.target.nodeName=="BUTTON"){
      let item= event.target.parentElement;
      item.remove();
    }
})
// ul.addEventListener("click",(event)=>{
   
//     if(event.target.classList.contains("delete")){
//       let item= event.target.parentElement;
//       item.remove();
//     }
// })





// ye chije kam nahi karti becouse .delete button dynametically create ho rha he hai  to esake kiye event delegation ka use karna padega
// let dltbtns=document.querySelectorAll(".delete")
// for (dltbt of dltbtns){
//     dltbt.addEventListener("click",()=>{
//         console.log("btn cliked")
//     })
// }
