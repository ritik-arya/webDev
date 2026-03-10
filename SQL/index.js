const { faker } = require('@faker-js/faker');
const { v4: uuidv4 } = require('uuid');


const mysql = require('mysql2');
const express = require("express");
const app = express();
const port = 8080;
const path = require("path");

const methodOverride = require("method-override");
app.use(methodOverride("_method"));

app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views"));

const connection = mysql.createConnection({
  host: '127.0.0.1',
  user: 'root',
  database: 'arya_app',
  password: "Ritik@>70"
});
// let createRandomUser = () => {
//   return [
//    faker.string.uuid(),
//     faker.internet.username(), // before version 9.1.0, use userName()
//     faker.internet.email(),
//      faker.internet.password()
//   ];
// }

app.get("/", (req, res) => {
  let q = 'SELECT count(*) FROM arya_app.user;'
  try {
    connection.query(q, (err, result) => {
      if (err) throw err;
      let alluser = result[0]["count(*)"]
      res.render("home.ejs", { alluser });
    })
  } catch (err) {
    console.log(err);
    res.send("Somting error in Database!");
  }
})

app.get("/user", (req, res) => {
  let q = `SELECT * FROM arya_app.user;`
  try {
    connection.query(q, (err, users) => {
      if (err) throw err;
      // res.send(users);
      res.render("user.ejs", { users });
    })
  } catch (err) {
    console.log(err);
    res.send("Somting error in Database!")
  }

})

app.get("/user/:id/edit", (req, res) => {
  let { id } = req.params;
  let q = `SELECT * FROM arya_app.user WHERE id='${id}';`
  try {
    connection.query(q, (err, result) => {
      if (err) throw err;
      let user = result[0];
      res.render("edit.ejs", { user });
    })
  } catch (err) {
    console.log(err);
    res.send("Somting error in Database!")
  }
})

app.patch("/user/:id", (req, res) => {
  let { username: newuser, password: newpassword } = req.body;
  let { id } = req.params;

  let q = `SELECT * FROM arya_app.user WHERE id='${id}';`
  try {
    connection.query(q, (err, result) => {
      if (err) throw err;
      if (newpassword != result[0].password) {
        res.send("Someting password error....");
      } else {
        let q1 = `UPDATE user SET username='${newuser}' WHERE id='${id}'`
        connection.query(q1, (err, result) => {
          if (err) throw err;
          res.redirect("/user");
        })
      }


    })
  } catch (err) {
    console.log(err);
    res.send("Somting error in Database!")
  }

})

app.get("/user/add", (req, res) => {
  let id = uuidv4();
  res.render("newuser.ejs", { id });

})

app.post("/user/:id/Submit", (req, res) => {

  let { id } = req.params;
  let { email: newemail, username: newuser, password: newpassword } = req.body;
  let q = `INSERT INTO user (id,email,username,password) VALUES (?, ?, ?, ?)`
  try {
    connection.query(q, [id, newemail, newuser, newpassword], (err, result) => {
      if (err) throw err ;
       else {
        res.redirect("/user");
      }
    });
  }
  catch (err) {
    console.log(err);
    res.send("Somting error in Database!")
  }

})


app.delete("/user/:id", (req, res) => {
  let { id } = req.params;
  let q = `DELETE FROM user WHERE id='${id}'`
  try{connection.query(q, (err, result) => {
    if (err) throw err;
    else{
      res.redirect("/user");
    }
  })}
 catch (err) {
    console.log(err);
    res.send("Somting error in Database!")
  }

})


app.listen(port, () => {
  console.log("Server is start....");
})


