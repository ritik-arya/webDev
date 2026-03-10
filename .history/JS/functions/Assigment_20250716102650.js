function largerNum(arr){
    let larg=0;
    for(let i=0; i<arr.length; i++){
        if(arr[i]>larg){
            larg=arr[i];
        }
    }
  console.log|(larg);
}
let arr=[76,96,25,78,40,72,80];
largerNum(arr)
