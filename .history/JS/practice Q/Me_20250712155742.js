let name = "   Ritik Arya   ";
console.log(name.trim());


let city = "delhi";
let upper=city.toUpperCase();
console.log(upper);
console.log(upper.toLowerCase());


let slogan = "MAKE INDIA CLEAN";
console.log(slogan.toLowerCase());

let fruit = "Banana";
console.log(fruit.indexOf("a"));


let sentence = "I am learning JavaScript";
console.log(sentence.indexOf("Java"));


let messy = "   hello world   ";
console.log(messy.trim().toLowerCase());



let text = "JavaScriptIsFun";
console.log(text.slice(4,8));



let tech = "I love Java!";
console.log(tech.replace("Java","Python"));
console.log(tech[3].toUpperCase())



let word = "banana";
console.log(word.replace("a","@"));



let myname="     rItIk      "
let trm=myname.trim();
let lwr=trm.toLowerCase();
let format=lwr[0].toUpperCase()+lwr.slice(1);
console.log(format)
