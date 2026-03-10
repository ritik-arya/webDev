let body=document.querySelector('body');
let input=document.createElement('input');


body.append(input);
let btn =document.createElement('button');
btn.innerText="Click me!"
btn.style.backgroundColor="pink"
btn.style.borderRadius="25px"
btn.style.marginRight="10px"
body.append(btn)
input.setAttribute('placeholder','username');
btn.setAttribute("id","btn")
let btnid=document.querySelector("#btn");
btnid.style.backgroundColor="blue"
btnid.style.color="white"
let h1=document.createElement('h1');
body.append(h1);
h1.innerText="DOM Practice"
h1.style.textDecoration="underline purple"
let para=document.createElement('p')
para.innerHTML="Apna College <b>Delta</b> Practice as your Student"
body.append(para)