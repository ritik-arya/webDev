//Q1

function pass(arr){
    let Square=arr.map((ele)=>(ele*ele));
    console.log(Square);
    let sum=arr.reduce((sum,ele)=>(sum+ele));
     console.log(sum);
     return sum/(arr.lenth);

}

let array=[56,78,59,60,67,68,60]
console.log(pass(array));
