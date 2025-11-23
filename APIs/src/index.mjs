import express from "express";

//https://www.youtube.com/watch?v=nH9E25nkk3I
 //35.55


const app = express();

const PORT = process.env.PORT || 3000;

const mockUsers = [
    { id: 1, username: "yash", displayname: "yash0" },
    { id: 2, username: "yash1", displayname: "yash11" },
    { id: 3, username: "yash2", displayname: "yash22" },
    { id: 4, username: "yash4", displayname: "yash33" },
  ]


//API routes
app.get("/", (req, res) => {
  res.status(201).send({ msg: "hello world!" });
});

app.get("/api/users", (req, res) => {

//Querry Parameters
    console.log(req.query);
    const {query : {filter, value}} = req;

    
  res.send(mockUsers);
});


//dynamic Prameters or Route Paramters

app.get('/api/users/:id', (req, res) => {
    console.log(req.params)
    const parsedID = parseInt(req.params.id);
    console.log(parsedID);
    if(isNaN(parsedID)) return res.status(400).send({msg : "invalid ID"});

    const findUser =mockUsers.find((user) => user.id === parsedID);
    if(!findUser) return res.sendStatus(404);
    return res.send(findUser);
})



// Querry Parameters







app.get("/api/products", (req, res) => {
    res.send([{ id : '01', Name : 'yash:D'}])
})

app.listen(PORT, () => {
  console.log("Server started", PORT);
});
