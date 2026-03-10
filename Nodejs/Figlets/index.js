let figlet=require("figlet");
let name=prompt("Enter your name")
figlet(name, function (err, data) {
  if (err) {
    console.log("Something went wrong...");
    console.dir(err);
    return;
  }
  console.log(data);
});