let roman=document.querySelector(".roman");
let ans=document.querySelector("#ans")
let check=document.querySelector("#btn");

check.addEventListener("click",()=>{
   let str=roman.value;
   
   if(str!=""){
     let decimal=romanToInt(str)
   ans.innerHTML=decimal;
   }
   else{
    ans.innerHTML="Pz! Roman No ";
   }
  
})

function romanToInt(str) {
  const romanMap = {
    'I': 1, 'V': 5, 'X': 10, 'L': 50,
    'C': 100, 'D': 500, 'M': 1000
  };

  let total = 0;

  for (let i = 0; i < str.length; i++) {
    let curr = romanMap[str[i]];
    let next = romanMap[str[i + 1]];

    
    if (next && curr < next) {
      total += (next - curr);
      i++; 
    } else {
      total += curr;
    }
  }

  return total;
}
