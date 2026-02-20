import express from "express"
const app = express()
const  PORT = 3000

//Define a sample route 
app.get('/', (req, res)=>{
    res.send('hello world');
})

//Dynanic route
app.get('/user/:username ', (req, res)=>{
    const username = req.params.username;
    res.send(`welcome ${username} to my website`)
})

/*

app.get("/about", (req , res)=>{
     res.send("I am in about page");
});

app.get("/contact", (req , res)=>{
     res.send("I am in contact page");
});


*/

//start a server using call back function 

app.listen(PORT ,()=>{
    console.log(`Running a server  in http://localhost:${PORT}`);
    
})