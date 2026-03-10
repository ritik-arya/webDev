//Q1

function pass(arr){
    let Square=arr.map((ele)=>{
        return ele*ele;
    })
    console.log(Square);
    let sum=arr.reduce((sum,ele)=>(sum+ele))

}
