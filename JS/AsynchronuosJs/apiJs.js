
// JSON data to JS Object Data


// let jsondata = 
// '{"fact":"A cat uses its whiskers for measuring distances.  The whiskers of a cat are capable of registering very small changes in air pressure.","length":134}'

// let vailidRes=JSON.parse(jsondata)
// console.log(vailidRes);

// JS object to JSON data


//API calls shikhane vale hai


// let URL="https://catfact.ninja/fact"
// fetch(URL)
// .then((res)=>{

//     return res.json();
// })
// .then((data)=>{
//     console.log(data.fact);
//     return fetch(URL);
// })
// .then((res)=>{
//     return res.json();
// })
// .then((data)=>{
//     console.log("data2 ",data.fact);
// })
// .catch((err)=>{
//     console.log("ERROR",err);
// })



// using async and awiat

//  let URL="https://catfact.ninja/fact"

//  async function getFact(){

//    let res=await fetch(URL)
//    let data=await res.json();
//    console.log(data.fact);

//  }


// axios : it is library to make HTTp request

// let btn= document.querySelector("button");

// btn.addEventListener("click", async ()=>{
//    let rdmtext=  await getFact();
//    let para=document.querySelector("p");
//    para.innerText=rdmtext;
// })

// let url = "https://catfact.ninja/fact"

// async function getFact() {
//   try {
//     let res = await axios.get(url);
//    return res.data.fact;
//   }
//   catch (e) {
//     return "ERROR";
//   }


// }





// random image 
// let url = ""
// let btn= document.querySelector("button");

// btn.addEventListener("click", async ()=>{
//    let rdmtext=  await getFact();
//    let para=document.querySelector("p");
//    para.innerText=rdmtext;
// })




// how to send headers with api


// let url2 = "https://icanhazdadjoke.com/"
// async function getJoke() {
//   try {
//     const header = { headers: { accept: "application/json" } }
//     let res = await axios.get(url2, header);
//     console.log(res.data.joke);
//   }
//   catch (e) {
//     return "ERROR";
//   }

// }




