// let name = "   Ritik Arya   ";
// console.log(name.trim());


// let city = "delhi";
// let upper=city.toUpperCase();
// console.log(upper);
// console.log(upper.toLowerCase());


// let slogan = "MAKE INDIA CLEAN";
// console.log(slogan.toLowerCase());

// let fruit = "Banana";
// console.log(fruit.indexOf("a"));


// let sentence = "I am learning JavaScript";
// console.log(sentence.indexOf("Java"));


// let messy = "   hello world   ";
// console.log(messy.trim().toLowerCase());



// let text = "JavaScriptIsFun";
// console.log(text.slice(4,8));



// let tech = "I love Java!";
// console.log(tech.replace("Java","Python"));
// console.log(tech[3].toUpperCase())



// let word = "banana";
// console.log(word.replace("a","@"));



// let myname="     rItIk      "
// let trm=myname.trim();
// let lwr=trm.toLowerCase();
// let format=lwr[0].toUpperCase()+lwr.slice(1);
// console.log(format)




let str = "IIi";
let obj2 = [...str]
let count = 0;
let newStr="";
for (let s of obj2) {
    if (s != "I" && s != "V" && s != "X" && s != "L" && s != "C" && s != "D" && s != "M") {
        console.log("Wrong! Roman No")
        break;
    } else {
        newStr += s;
    }
}
//wrong

//   let newStr=""
//     for (let s of str) {
//         if (s != "I" && s != "V" && s != "X" && s != "L" && s != "C" && s != "D" && s != "M"){
//          ans.innerHTML = "Wrong! Roman No";
//          break;
//         }
//         else{
//             newStr+=s;
//         }
       
// }

