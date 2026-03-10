// function largerNum(arr){
//     let larg=0;
//     for(let i=0; i<arr.length; i++){
//         if(arr[i]>larg){
//             larg=arr[i];
//         }
//     }
//  return larg;
// }
// let arr=[76,96,25,78,40,72,80];
// console.log(largerNum(arr))

// function largerNum(arr, num) {

//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] > num) {
//             console.log(arr[i]);
//         }
//     }
//     return larg;
// }
// let arr = [76, 96, 25, 78, 40, 72, 80];
// let num = 40;
// console.log(largerNum(arr, num))



//  let str="acsasdfrksdfhdsfxcvfsvd";
// function removeDublicteStr(str){
//     let result="";
//     for(let i=0; i<str.length;i++){
//         let current=str[i];
//         if(result.indexOf(current)==-1){
//             result+=current;
//         }
//     }
//     return result;
// } 
// console.log(removeDublicteStr(str))


// function dublicateStr(str){
//     for(let i=0; i<str.length; i++){
//         let char=str[i];
//         let dubli=""
//         let count=0;
//         for(let j=0; j<str.length; j++){
//             if(dubli.indexOf(char)==-1){
//                  if(char==str[j]){
//                 count++;
//             }
//             }
           
//         }
//         console.log(`Character is: ${char} ,and ${count}`);
//         count=0;
//     }
// }
// dublicateStr(str)

// let country=["india","Australiya","Afrika","United State of america"]
// function largecountryname(counrty){
//     let idx=0;
//     for( let i=0; i<counrty.length; i++){
//         let resultlen=counrty[idx].length;
//         let current=counrty[i].length;
//         if(resultlen<current){
//             idx=i;
//         }
//     }
//     return counrty[idx];
// }
// console.log(largecountryname(country))