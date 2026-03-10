//Q1

function pass(arr){
    let Square=arr.map((ele)=>(ele*ele));
    console.log(Square);
    let sum=arr.reduce((sum,ele)=>(sum+ele));
     console.log(sum);
     return sum/(arr.lenth);

}

let array=[25]
console.log(pass())
