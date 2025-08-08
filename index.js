const { faker } = require('@faker-js/faker');
const mysql=require("mysql2");
const express= require("express");
const app=express();
const port=8080;
const path=require("path");
const methodOverride=require("method-override");


app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));

app.set("view engine", "ejs");
app.set("views",path.join(__dirname, "/views"));


const connection =  mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'test',
  password:"Mangesh@1648"
});

// home route 
app.get("/", (req, res)=>{
  let q =`select count(*) from indresh`;
  try{ connection.query(q, (err, result)=>{
        if (err) throw err;
       // console.log(result);
        let count=result[0]['count(*)'];
       // console.log({count});
        res.render("home.ejs", {count});

      });
    } catch(err) {
      console.log(err);
      res.send("some error occur");
    }
})

app.get("/show", (req, res)=>{
  let q=`select * from indresh`;
  try{ connection.query(q, (err, users)=>{
    if (err) throw err;
   // console.log(users);
   
   //res.send(result);
   res.render("show.ejs", {users});

  });
} catch(err) {
  console.log(err);
  res.send("some error occur");
}

});

app.get("/show/:id/edit", (req, res)=>{
  let {id}=req.params;
  let q=`select * from indresh where id ='${id}'`;
  try{ connection.query(q, (err, result)=>{
    if (err) throw err;
    console.log(result);
   let user=result[0];
   //res.send(user);
  res.render("edit.ejs" ,{user});

  });
} catch(err) {
  console.log(err);
  res.send("some error occur");
}
});

app.patch("/show/:id", (req, res)=>{
  let {id} =req.params;
  let {password:formPassword, username:newUsername} =req.body;
  let q=`select * from indresh where id='${id}'`;
  try{ connection.query(q, (err, result)=>{
    if (err) throw err;
    console.log(result);
   let user=result[0];
   if(formPassword !=user.password){
    res.send("wrong Password");
   } else {
    let q2=`Update indresh SET username='${newUsername}' where id='${id}'`;
    connection.query(q2, (err, result)=>{
      if (err) throw err;
     res.redirect("/show");
    })
   }
   
  });
} catch(err) {
  console.log(err);
  res.send("some error occur");
}
})

app.listen(port, (req, res)=>{
  console.log(" this app is listening on port 8080");
});


  
// let q= "insert into indresh(id, username, emailId, password) values ? ";
// let indreshs=[
// ["124", "rahula1341", "abcb@gmail.com", "abacd"],
// ["125", "rahulb1341", "abce@gmail.com", "abacf"],
// ];

let getRandomUser=() =>{
  return [
    faker.string.uuid(),
    faker.internet.username(),
    faker.internet.email(),
    faker.internet.password(),
  ];
}

// let q="insert into indresh(id, username, emailId, password) values ?";
// let data=[];
// for(let i=1; i<=100; i++){
//   data.push(getRandomUser());
  
// }
  
//  try{ connection.query(q,[data], (err, result)=>{
//     if (err) throw err;
//     console.log(result);
//   });
// } catch(err) {
//   console.log(err);
//   res.send("some error occur");
// }
  
// connection.end();



 
//console.log(getRandomUser());